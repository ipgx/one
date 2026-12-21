import * as T from 'three'

const vertexShader = `
  attribute float lift;
  uniform float pull;
  varying vec3 p, n;
  varying vec2 st;
  void main(){
    st=uv;
    p=(modelMatrix*vec4(position,1.)).xyz;
    p.y+=lift*pull;
    n=mat3(modelMatrix)*normal;
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
  }
`

const common = `
  uniform vec2 size, sun, cut;
  uniform float light, pull;
  uniform sampler2D grain, reflection;
  varying vec3 p,n;
  varying vec2 st;
  const float pi=3.14159265;
  const vec3 coal=vec3(.025,.052,.068);
  const vec3 blue=vec3(.16,.255,.30);
  const vec3 ivory=vec3(1.,.91,.71);
  const vec3 gold=vec3(1.,.615,.25);
  const vec3 copper=vec3(.69,.32,.135);
  float sat(float a){return clamp(a,0.,1.);}
  float noise2(vec2 a){return texture2D(grain,(a+.5)/256.).r;}
  float grit(vec2 a){return texture2D(grain,(a+.5)/256.).g;}
  float fbm(vec2 a){
    return noise2(a)*.48+noise2(a*2.15)*.26+noise2(a*4.2)*.15+noise2(a*8.4)*.075+noise2(a*17.)*.035;
  }
  float dust(){
    vec3 q=fract(gl_FragCoord.xyx*vec3(.1031,.1030,.0973));
    q+=dot(q,q.yzx+33.33);
    return fract((q.x+q.y)*q.z)-.5;
  }
  float line(float x,float w){
    float aa=max(fwidth(x)*.63,.00001);
    return 1.-smoothstep(w-aa,w+aa,abs(x));
  }
  float ruled(float x,float w){
    float aa=max(fwidth(x)*.6,.00001);
    return (1.-smoothstep(w-aa,w+aa,abs(fract(x+.5)-.5)))*(1.-smoothstep(.24,.65,aa));
  }
  vec3 gilt(float l){
    return mix(mix(vec3(.12,.068,.031),vec3(.74,.43,.17),sat(l*1.39)),
               vec3(1.,.97,.77),pow(sat(l),3.8));
  }
  float salt(vec2 q){
    float s=noise2(q*1.7)*.3+fbm(q*9.)*.7-.5;
    float pits=grit(q*155.);
    return s*.65+.16*(noise2(q*88.)-.5)+.1*(pits-.5)-.17*smoothstep(.72,.9,pits);
  }
  vec3 haze(vec3 c,vec3 d){
    float range=length(p-cameraPosition);
    float r=length(d.xy-vec2(0.,sun.x));
    float a=1.-exp(-range*.018);
    vec3 air=mix(vec3(.19,.22,.26),vec3(.84,.405,.19),sqrt(light));
    c=mix(c,air,a*a);
    c+=gold*light*(.55*exp(-8.*r)+.091*exp(-3.*r))*(1.-exp(-range*.1));
    return c;
  }
`

const sky = `
  vec2 a=(p.xy-cameraPosition.xy)/(-p.z);
  float r=length(a-vec2(0.,sun.x));
  vec2 q=a*vec2(4.,12.);
  float mist=fbm(q+fbm(q*1.3));
  float cloud=fbm(q*vec2(2.,4.)+3.7*mist);
  float layer=fbm(q*vec2(2.,17.)+mist*3.);
  float ridge=smoothstep(.32,.68,.58*mist+.29*cloud+.13*layer);
  float y=a.y+.05*(ridge-.5);
  vec3 day=mix(vec3(1.,.74,.48),vec3(.79,.365,.172),smoothstep(.045,.22,y));
  day=mix(day,vec3(.12,.22,.30),smoothstep(.165,.44,y));
  day+=vec3(.27,.19,.145)*(ridge-.5)+.065*(cloud-.5)+.046*(layer-.5);
  vec3 night=mix(vec3(.74,.33,.168),vec3(.045,.108,.152),smoothstep(.115,.392,y))+.10*(ridge-.5);
  c=mix(night,day,pow(light,.57));
  float smoke=exp(-r*(4.9+1.5*(cloud-.5)));
  c=mix(c,vec3(.31,.119,.066)+.13*(cloud-.5),sqrt(light)*smoke);
  c+=vec3(.237,.067,.021)*exp(-abs(r-sun.y)*39.)*sqrt(light);
  c=mix(c,vec3(1.18,1.12,.94),1.-smoothstep(sun.y-.00052,sun.y+.00052,r));
`

const vault = `
  float u=st.x,v=st.y;
  vec2 q=vec2(u*22.,v*9.);
  float pores=salt(q);
  float bounce=smoothstep(.02,1.,v)*(.35+.65*pow(sin(pi*u),2.));
  float ribs=.5-.5*cos(2.*pi*118.*u);
  float groove=ruled(u*118.,.055);
  float joint=ruled(u*14.75,.012);
  c=coal+blue*(.06+v*.33+.085*ribs)+.32*pores;
  c+=mix(blue,vec3(1.,.72,.47),light)*bounce*(.19+.41*pow(v,5.))*(.8+.26*ribs);
  c*=1.-.18*groove-.42*joint;
  c+=gold*light*ruled(u*14.75+.017,.007)*(.18+.55*v);
  c*=.74+.26*smoothstep(0.,.018,1.-v);
  c=haze(c,d);
`

const stone = `
  vec2 q=vec2(st.x*9.,st.y*4.);
  float patina=salt(q);
  float r=pow(st.y,1.95);
  c=coal+blue*(.12+.42*r)+.38*patina;
  c*=1.-.49*ruled(st.x*19.,.004);
  c+=ivory*.12*light*r;
  c+=gold*.29*light*line(st.y-.965,.004);
`

const quadrant = `
  float u=st.x,v=st.y;
  float ao=smoothstep(.02,.2,v)*(1.-smoothstep(.46,1.,v));
  float groove=ruled(u*172.,.071);
  float w=.5+.5*cos(2.*pi*u*172.);
  float shaft=exp(-abs(v-.17+.16*cos(7.*u))*7.);
  vec2 q=vec2(u*21.,v*3.);
  float s=salt(q);
  c=coal+blue*(.37*ao+.12+.095*w)+.32*s;
  c+=light*vec3(1.,.735,.46)*(.38*shaft+.36*pow(1.-v,4.))*(.84+.18*w);
  c*=1.-.44*groove-.38*ruled(u*21.5,.012);
  c+=ivory*light*ruled(u*21.5-.017,.006)*(.17+.28*shaft);
  c+=gilt(.18+.41*shaft)*sat(line(v-.14,.006)+line(v-.17,.002)+line(v-.43,.002));
  c*=.5+.5*smoothstep(.1,1.1,p.y);
  c=haze(c,d);
`

const collar = `
  float u=st.x, v=st.y;
  float t=abs(v-.5);
  float spec=cos(u*17.+.3)*.25+.18+.25*v;
  float etch=ruled(u*360.,.065)*step(v,.39)+ruled(u*72.,.012)*step(v,.68);
  c=gilt(.052+.145*light+.5*spec+.28*light*spec+.14*grit(vec2(u*610.,v*6.)));
  c*=1.-.72*sat(etch)-.23*line(t-.35,.014);
  c+=ivory*(.26+.57*light)*(line(t-.486,.014)+.4*line(t-.403,.007));
  c=haze(c,d);
`

const wing = `
  float u=st.x, v=st.y;
  float r=length(p.xz);
  float grain=salt(vec2(r+p.x*.52,p.y));
  float roll=pow(1.-v,2.);
  float ao=1.-smoothstep(.72,1.,v);
  float shadow=smoothstep(.12,.8,1.-u*.86-v*.5);
  float rim=exp(-v*12.);
  float lit=smoothstep(.16,.83,1.-u-v*.65);
  float sunlit=(.66*lit+.32*rim+.19*roll)*(.58+.3*cos(r*.54+u*2.25)+.12*sin(r*2.6));
  if(p.x>0.) sunlit*=.46;
  c=coal*.84+blue*(.13+.28*roll+.13*shadow)+grain*.32;
  c+=mix(blue,vec3(1.,.73,.42),sqrt(light))*sunlit;
  c*=.49+.51*ao;
  c+=ivory*sqrt(light)*(.49*line(v-.012,.011)+.14*line(v-.047,.005));
  c*=1.-.42*ruled(u*12.,.008);
  c*=1.-.37*exp(-p.y*3.);
  c=haze(c,d);
`

const flank = `
  c=haze(coal+blue*(.14+.24*st.y)+.13*salt(p.xy),d);
`

const edge = `
  c=haze(mix(vec3(.26,.36,.37),ivory,light),d);
`

const sill = `
  float y=1.-st.y;
  float joints=ruled(p.x*.33,.014);
  c=vec3(.056,.083,.093)+.019*fbm(p.xy*.41)-.023*joints;
  c+=blue*(.42*pow(st.y,3.)+.16*fbm(p.xy*vec2(.2,.03)));
  c+=sqrt(light)*vec3(.51,.172,.065)*exp(-abs(p.x)*.13)*(.41+.59*st.y);
  c+=mix(blue,gold,sqrt(light))*.7*line(y,.008);
`

const table = `
  vec2 q=vec2(p.x,-p.z-4.12);
  float r=length(q);
  float a=atan(q.x,q.y);
  float marble=fbm(q*4.+.85*noise2(q*3.));
  float pore=salt(q*2.);
  float sheen=pow(max(.0,cos(2.*a-.25)),12.);
  float spec=exp(-abs(p.x)*4.)*(.66+marble);
  float shine=.15+.24*marble+.37*sheen+.14*spec+.16*pore;
  float jewelled=.34+.25*cos(6.*a)+.21*pow(abs(cos(3.*a)),3.);
  vec3 brass=gilt(.07+(.39+.56*light)*jewelled+.42*pore+.12*grit(q*90.));
  c=coal*.7+blue*(.36*marble+.78*shine)+.4*pore;
  c+=light*gold*spec*(.25+.23*sheen);
  c*=1.-.59*ruled(a*12./pi,.006);
  float inset=line(r-1.46,.112);
  float tick=sat(ruled(a*180./pi,.066)*step(r,1.43)+
                 ruled(a*36./pi,.024)*step(r,1.505)+ruled(a*12./pi,.012));
  c=mix(c,brass*(1.-tick*.83),inset);
  float ring=line(r-1.77,.024)+line(r-1.68,.006)+line(r-1.598,.011)+
    line(r-1.313,.01)+line(r-1.25,.005)+line(r-.885,.006)+line(r-.59,.014)+
    line(r-.51,.007)+line(q.x,.008);
  ring+=ruled(a*60./pi,.032)*line(r-1.18,.034)+ruled(a*12./pi,.015)*line(r-1.15,.066);
  c=mix(c,brass+.09*ivory*light,sat(ring));
  c+=ivory*light*line(r-1.566,.004);
  c*=.54+.46*smoothstep(.42,.56,r);
  float trace=abs(q.x-.28*q.y);
  float shadow=(1.-smoothstep(.019,.047,trace))*smoothstep(.05,.2,q.y);
  c+=gold*(1.-light)*.42*exp(-trace*4.)*smoothstep(.1,.55,q.y);
  c*=1.-.86*shadow;
  if(cut.x>0.){
    float gap=abs(q.y-2.8*(.097+.60*cut.x));
    float slit=length(vec2(max(.0,trace-.49*cut.y),gap*.36));
    c+=ivory*(.82*line(slit,.008)+.37*exp(-slit*52.));
  }
  if(p.y<.091)c*=.43;
`

const base = `
  c=coal+blue*noise2(p.xz*8.);
  c+=gold*.45*ruled(st.x*48.,.095);
`

const bronze = `
  vec2 wall=normalize(p.xz+vec2(.0001,4.12));
  float s=pow(abs(wall.x),3.);
  float gleam=pow(abs(dot(wall,vec2(.39,.921))),42.);
  float top=abs(n.y);
  c=gilt(.05+.08*light+.59*s+.52*gleam+top*.15+.14*noise2(p.xy*166.));
  c+=ivory*.25*top*light;
`

const gnomon = `
  float u=st.x, v=st.y;
  float mark=length(vec2((u-.5)*(.35-.25*v),.60*(v-.68)));
  if(mark<.019)discard;
  float slot=length(vec2(max(0.,abs(u-.5)-cut.y*2.)*.22,.6*(v-cut.x)));
  if(slot<.0045)discard;
  float brush=noise2(vec2(u*8.,v*220.));
  float patina=fbm(vec2(u*4.,v*6.));
  float glint=exp(-abs(u-.73-.14*v)*8.);
  c=gilt(.13+.1*light+glint*.53+.14*patina+.12*brush-.15*line(u-.16,.094));
  c*=1.-.69*sat(ruled(v*50.,.105)*step(u,.22)+ruled(v*10.,.023)*step(u,.4));
  c+=ivory*(.33+.39*light)*sat(line(mark-.022,.0025)+line(u-.964,.031)+line(u-.042,.025));
  c+=vec3(.55,.84,1.)*line(slot-.006,.002);
`

const pool = `
  vec2 uv=gl_FragCoord.xy/size;
  vec2 q=p.xz;
  float chop=fbm(q*vec2(.72,3.9));
  vec2 coord=q*vec2(2.4,12.)+2.7*chop+1.9*fbm(q*vec2(.74,1.2));
  float a=fbm(coord)-.50;
  float b=fbm(coord*1.83+vec2(.8,1.1))-.50;
  float ripple=a+.8*b+.42*(noise2(coord*4.4)-.5);
  float range=max(.0,-p.z);
  float spread=.32+2./range;
  vec2 wave=vec2(.072*b,.47*ripple)*spread;
  vec2 sampleAt=vec2(uv.x,1.-uv.y)+wave;
  float blur=.006*spread;
  vec3 ref=.56*texture2D(reflection,sampleAt).rgb+
    .22*texture2D(reflection,sampleAt+vec2(blur,.003)).rgb+
    .22*texture2D(reflection,sampleAt-vec2(blur,.003)).rgb;
  float fresnel=pow(1.-sat(abs(d.y)-.04*a),3.);
  c=mix(coal*.63,ref*vec3(.69,.7,.68),.23+.57*fresnel);
  float beam=abs(d.x-.36*b-.135*a);
  float flicker=smoothstep(.43,.63,.46+2.*a+1.6*b);
  float blaze=exp(-beam*33.)*flicker;
  c+=gold*light*(.066+.33*fresnel)*exp(-beam*15.);
  c+=sqrt(light)*blaze*(ivory*1.27+gold*.36);
  c+=light*gold*pow(sat(1.-5.*abs(ripple-.21)),9.)*exp(-7.*abs(d.x))*.61;
  c+=blue*(.09*a+.13*b);
  c*=.59+.41*smoothstep(1.86,2.5,length(q+vec2(0.,4.12)));
`

export function shader(uniforms) {
  const pixels = new Uint8Array(256*256*4)
  let seed=312
  for(let i=0;i<pixels.length;i++) {
    seed=(Math.imul(seed,1664525)+1013904223)>>>0
    pixels[i]=seed>>>24
  }
  const grain = new T.DataTexture(pixels,256,256)
  grain.wrapS=grain.wrapT=T.RepeatWrapping
  grain.minFilter=T.LinearMipmapLinearFilter
  grain.magFilter=T.LinearFilter
  grain.generateMipmaps=true
  grain.needsUpdate=true
  uniforms.grain={value:grain}
  const paints={}
  for(const [key,body] of Object.entries({sky,vault,stone,quadrant,collar,wing,flank,edge,sill,table,base,bronze,gnomon,pool})) {
    paints[key]=new T.ShaderMaterial({
      uniforms, vertexShader, side:T.DoubleSide,
      fragmentShader:common+`
        void main(){
          ${key==='pool'||key==='sky'?'':'if(p.y<0.)discard;'}
          vec3 d=normalize(p-cameraPosition);
          vec3 c;
          ${body}
          vec2 screen=2.*gl_FragCoord.xy/size-1.;
          c*=1.-.153*dot(screen,screen);
          c=clamp(c,0.,1.);
          c=mix(c,c*c*(3.-2.*c),.24);
          gl_FragColor=vec4(c+.031*dust(),1.);
        }
      `
    })
  }
  return paints
}
