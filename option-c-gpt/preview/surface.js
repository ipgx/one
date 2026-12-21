// Lighting is authored in display colours. The mirror and the eye use the same palette.
export const vertex = `
attribute float rise;
uniform float pull;
varying vec3 point;
varying vec2 st;
void main(){
  point = (modelMatrix * vec4(position,1.)).xyz + vec3(0.,rise*pull,0.);
  st = uv;
  gl_Position = projectionMatrix * viewMatrix * vec4(point,1.);
}`

export const common = `
uniform vec2 resolution;
uniform float opening, waterY, mirror, focal, eye, sill;
uniform sampler2D rand;
varying vec3 point;
varying vec2 st;
const vec3 fire = vec3(1.,.625,.268);
const vec3 ink = vec3(.024,.054,.065);
const vec3 ivory = vec3(1.,.904,.73);
float sat(float t){return clamp(t,0.,1.);}
float grain(){
  return fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5;
}
float n(vec2 p){ return texture2D(rand, p / 512.).r; }
float fBm(vec2 p){
  mat2 m = mat2(1.6,1.2,-1.2,1.6);
  return .5*n(p)+.26*n(m*p)+.15*n(m*m*p)+.09*n(m*m*m*p);
}
float g(float x){return exp(-x*x);}
vec2 slope(){return point.xy / -point.z;}
vec3 optics(vec3 col){
  vec2 q = (gl_FragCoord.xy - resolution * vec2(.5, .6-.2*mirror))/focal;
  q.x -= eye * (1./4.8 - 1./320.);
  float d = length(q);
  col += fire * opening * (.25*exp(-8.*d)+.22*g(d*26.));
  col *= 1.-.39*dot(q,q);
  return col + grain()*.043;
}
void clipPool(){ if(mirror > .5 && point.y < waterY) discard; }
vec3 atmosphere(vec2 p){
  float cloud = fBm(p*vec2(5.,11.)+fBm(p*6.)*.75)-.5;
  float stratus = fBm(p*vec2(9.,73.)+cloud*2.)-.5;
  float smoke = cloud*.092 + stratus*.03;
  float a = length(p*vec2(.74,1.))+smoke*smoothstep(.03,.22,length(p));
  vec3 col = mix(vec3(.22,.066,.045), vec3(.98,.443,.13),smoothstep(.018,.188,a));
  col = mix(col,vec3(1.065,.895,.662),smoothstep(.09,.31,a));
  col = mix(col,vec3(.83,.837,.806),smoothstep(.29,.57,a+smoke));
  float angle = atan(p.x,p.y);
  float shafts = fBm(vec2(angle*20.,a*4.))-.5;
  col += (vec3(.076,.056,.039)*shafts + .014)*opening*g((a-.18)*6.);
  vec3 dusk = mix(vec3(.063,.112,.157),vec3(.35,.45,.52),smoothstep(.095,.45,a+smoke));
  dusk += vec3(.88,.31,.077)*g((a-.177)*10.8);
  return mix(dusk,col,smoothstep(0.,.36,opening)) + cloud*.12+stratus*.04;
}
vec3 lip(vec2 p){
  float h = sill-p.y;
  vec3 col = mix(vec3(.047,.07,.083), vec3(.345,.195,.112),exp(-max(h,0.)*30.));
  col += (fBm(p*vec2(64.,620.))-.5)*.066;
  col += (.22+opening*.35)*fire*(1.-smoothstep(.0002,.002,h));
  col += ivory*.13*g((h-.006)*800.);
  return col;
}
`

export const sky = common + `
void main(){
  gl_FragColor=vec4(optics(atmosphere(slope())),1.);
}`

export const horizon = common + `
void main(){
  gl_FragColor = vec4(optics(lip(slope())),1.);
}`

// Limestone inclusions, erosion and fine combing in surface coordinates.
const stone = common + `
float shell(vec2 uv){
  float dust = n(uv*138.);
  float strata = fBm(uv*vec2(1.3,13.)+fBm(uv*1.8));
  float flea = n(uv*vec2(73.,143.)+strata*2.);
  return (strata-.5)*.28 + (dust-.5)*.16 -.24*smoothstep(.72,.95,flea)+.14*smoothstep(.73,.96,dust);
}
vec3 weather(vec3 col, vec2 uv){
  float grit = shell(uv);
  float veins = fBm(uv*vec2(1.3,4.8)+.58*fBm(uv*8.));
  float holes = smoothstep(.67,.86, n(uv*vec2(49.,85.)+veins*2.) + .37*(veins-.5));
  float flake = n(uv*vec2(97.,66.)+veins*4.);
  float crack = g((veins-.43)*103.)*smoothstep(.3,.85,n(uv*3.));
  col += (col*1.95+.115)*grit;
  col *= .63+.70*veins-.48*holes-.21*crack;
  col += (.047*smoothstep(.77,.94,flake)+.12*max(0.,dFdx(holes)))*(.15+.83*col);
  float wet = point.y-waterY+grit*.11;
  col *= .43+.57*smoothstep(.02,.28,wet);
  col += (.08+.22*opening)*fire*g(wet*32.);
  return col;
}
`

export const vault = stone + `
uniform float section;
void main(){
  clipPool();
  float u=st.x, t=st.y;
  float k = t*7.+(n(st*vec2(55.,9.))-.5)*.009;
  float ribs = fract(k);
  vec2 uv = vec2(u*9.8, t*3.3);
  float veins = fBm(uv*vec2(.6,9.));
  float shade = .24+.54*smoothstep(.04,.69,u)+.19*cos(3.6*u-1.9*t);
  float b = pow(sat(t),.54);
  float seam = g((ribs-.14)*19.);
  float glint = g((ribs-.19)*33.);
  vec3 col = mix(vec3(.018,.033,.045), vec3(.222,.302,.35), b*b*shade);
  col += vec3(.49,.38,.28) * pow(sat(t),6.)*shade;
  col *= .57+.29*ribs-.52*seam+.25*glint + .04*cos(524.*t);
  col += vec3(.055,.063,.07)*g((t-.80)*12.);
  col += ivory*(.105+.19*opening)*g((t-.923)*145.);
  col += ivory*(.12+.48*opening)*g((t-.975)*31.);
  col += fire*(.17+.48*opening)*g((t-.999)*103.);
  col *= .57+veins*.89;
  if(section==1.){
    col = mix(vec3(.067,.114,.129),vec3(.72,.647,.525),pow(1.-t,.64)*(.55+.42*u));
    col *= .85+.15*fract(t*39.);
    col += ivory*(.17+.47*opening)*g(t*20.);
    uv.y *= 1.6;
  }
  if(section==2.){
    col = mix(vec3(.37,.34,.265),vec3(.07,.07,.058),smoothstep(.0,.33,t));
    col *= .81+.28*veins;
    col += ivory*(.23+.55*opening)*g(t*62.);
  }
  gl_FragColor=vec4(optics(weather(col,uv)),1.);
}`

export const years = stone + `
void main(){
  clipPool();
  float u=st.x, v=st.y, z=-point.z;
  vec2 p=slope();
  vec2 uv=vec2(u*1.75, v*z*.48);
  float seam = .14+.86*pow(sat(u),1.66);
  float lift = exp(-v*3.6);
  float shade = .58*seam*lift;
  float edge = 1.-smoothstep(0.,max(.007,fwidth(v)),v);
  vec3 col = mix(vec3(.015,.036,.049), vec3(.58,.546,.465),shade);
  col += ivory * .14*g((u-.95)*19.)*lift;
  col += fire*opening*(.052+.28*seam)*lift;
  col += (ivory*.13+fire*opening*.46)*edge;
  col *= (.81+.12*fract(v*93.)+.1*u);
  col = weather(col,uv);
  float haze=smoothstep(40.,82.,z);
  float wetLine=1.-smoothstep(-.08,.035,p.y);
  vec2 view=p-vec2(eye*(1./z-1./448.),0.);
  vec3 mist=mix(lip(view),atmosphere(view),smoothstep(sill-.001,sill+.001,p.y));
  vec3 rust=mix(vec3(.12,.14,.16),vec3(.57,.24,.066),opening);
  mist=mix(mist,rust,wetLine*.27);
  col=mix(col,mist,haze*(.994-.13*wetLine));
  col+=fire*opening*(.15+.27*wetLine)*smoothstep(17.,44.,z)*(1.-haze);
  gl_FragColor=vec4(optics(col),1.);
}`

export const wing = stone + `
void main(){
  clipPool();
  float u=st.x, v=st.y;
  vec2 p=slope();
  float z = -point.z;
  float veins = fBm(vec2(u*44.,v*6.));
  float seams = fract(v*18.+.014*veins);
  float line = g((seams-.09)*27.);
  float shade = exp(-10.*v)*(.29+.71*smoothstep(.04,.87,u));
  vec3 col = mix(vec3(.009,.025,.037),vec3(.89,.86,.78),shade);
  col += fire * (opening*.45*shade);
  col += ivory*(.52+.43*opening)*g(v*111.);
  col *= .77+.24*seams-.49*line+.23*g((seams-.14)*36.);
  col *= .79+.4*veins;
  col += vec3(.24,.21,.175)*pow(sat(u),6.);
  col += vec3(.049,.081,.099)*(.63+.55*sin(34.*v+.4))*smoothstep(.03,.18,v);
  float joints = fract(v*184.+.022*veins);
  col *= .9+.10*joints;
  col += ivory*(.09+.16*opening)*g((v-.054)*510.);
  col *= .44+.56*smoothstep(-.03,.002, .147-v-.045*sin(u*5.));
  col += fire*(.06+.15*opening)*g((v-.145+.045*sin(u*5.))*380.);
  col = weather(col,vec2(u*17.,v*12.));
  gl_FragColor=vec4(optics(col),1.);
}`

export const water = common + `
uniform sampler2D reflection;
void main(){
  vec2 q=gl_FragCoord.xy/resolution;
  vec2 p=point.xz;
  float z=-p.y;
  float a=fBm(p*vec2(2.1,5.7))-.5;
  vec2 w=p*vec2(3.8,23.)+a*2.6;
  float ripple = n(w)-n(w+.8);
  float r = n(w*2.84)-.5;
  float dx = a*.14 + ripple*.044;
  float dy = ripple*.134 + a*.075+r*.048;
  vec2 offset=vec2(dx,dy)*(.21+.62*(1.-smoothstep(3.,23.,z)));
  vec2 sampleAt=vec2(q.x,1.-q.y)+offset;
  vec3 c=texture2D(reflection,sampleAt).rgb*.46;
  c+=texture2D(reflection,sampleAt+offset*.21).rgb*.28;
  c+=texture2D(reflection,sampleAt-offset*.18).rgb*.26;
  c*=mix(vec3(.045,.083,.109),vec3(.68,.516,.41),smoothstep(4.,25.,z));
  c+=vec3(.005,.016,.023);
  c+=vec3(.04,.052,.051)*(ripple*.86+r*.37+a);
  c*=.75+.25*g(p.x*.38);
  float dir=(q.x-.5)*resolution.x/focal - eye*(1./4.8-1./z);
  float d=abs(dir);
  float path = g(d*7.);
  float ray=g((dir+dx*1.44)*40.);
  float flicker = smoothstep(.16,.46,abs(ripple*1.12+r*.9+a));
  float light=(ray*(.58+flicker*1.86)+path*(.091+.178*flicker))*smoothstep(3.,8.,z);
  light+= g(d*10.)*(.09+.63*flicker)*smoothstep(3.,5.,z);
  c+=opening*fire*light;
  c+=opening*ivory*.49*pow(max(light-.77,0.),2.);
  float bounce=.63*exp(-1.5*abs(p.x))+.24;
  c+=vec3(.135,.139,.13)*bounce*smoothstep(.08,.73,ripple+a+r);
  float halo = abs(p.x)-.245;
  c *= .65+.35*smoothstep(.0,.8,halo+smoothstep(5.7,7.,z));
  gl_FragColor=vec4(optics(c),1.);
}`

// Trace a ray from the stone to each window through the same brass profile.
const blade = `
uniform vec2 ray1, ray18;
uniform float cut, width;
float edgeAt(vec2 a){ return min(.61-.32*a.x-a.y,.185-.107*a.y-abs(a.x)); }
float slot(vec2 a){ return length(vec2(max(abs(a.x)-width,0.),a.y-cut))-.011; }
`
export const ledge=stone+blade+`
float beam(float sourceX, vec2 ray){
  float t=(-4.8-point.z)/(2.7-point.z);
  vec2 a=mix(point.xy,vec2(sourceX,ray.y),t)-vec2(0.,waterY+.044);
  float margin=abs(a.x);
  float light=(1.-smoothstep(.39,.41,margin)) * smoothstep(-.088,-.035,t);
  float shadow=smoothstep(-.006,.006,edgeAt(a))*step(0.,t);
  float hole=1.-smoothstep(-.004,.004,slot(a));
  return ray.x*light*(1.-shadow+shadow*hole*1.9);
}
void main(){
  clipPool();
  float z=-point.z;
  vec2 uv=point.xz;
  float s=fBm(uv*vec2(16.,5.));
  float edge=abs(2.*st.x-1.);
  float toe=g(length(vec2(point.x*4.,(z-4.8)*8.)));
  vec3 col=vec3(.092,.134,.157)*(.33+1.2*s);
  float sun=g((point.x+.12*(s-.5))*3.)*smoothstep(4.8,7.,z);
  col+=opening*(fire*sun*(.39+s)+.15*g(point.x*2.)*smoothstep(4.,6.8,z));
  col*=1.-.7*toe;
  col=weather(col,uv*1.7)*1.52;
  float fleck=n(uv*vec2(67.,41.));
  col+=vec3(.091,.107,.119)*smoothstep(.6,.9,fleck)*s;
  float beamLight=beam(3.6,ray1)+beam(-3.6,ray18);
  col+=beamLight*vec3(1.,.679,.307)*(.31+.61*s+.31*fleck+shell(uv*2.));
  col*=1.-.65*g((edge-.944)*157.);
  col+=ivory*(.135+.24*opening)*g((edge-.952)*206.);
  col+=ivory*(.19+.56*opening)*pow(edge,52.)*(.12+s);
  col+=vec3(.18,.145,.107)*g((z-2.718)*82.);
  gl_FragColor=vec4(optics(col),1.);
}`

export const metal=common+blade+`
void main(){
  clipPool();
  vec2 a=point.xy-vec2(0.,waterY+.044);
  float edge=edgeAt(a), hole=slot(a);
  if(edge<0. || hole<0.) discard;
  float facet=a.x-.068+.052*a.y;
  float brush=.63+.31*n(a*vec2(12.,560.))+.27*n(a*512.);
  float burnish=.23+.28*fBm(a*vec2(28.,19.))+.12*sin(a.y*13.);
  float glow=ray1.x+ray18.x;
  float gold=burnish+.39*step(0.,facet)+.31*g(facet*52.);
  vec3 col=mix(vec3(.032,.055,.063),vec3(1.,.62,.244)*gold*brush,.05+.67*glow);
  col+=opening*fire*.46*smoothstep(.37,.64,a.y);
  col+=ivory*(.28+.54*opening+.28*glow)*exp(-edge*140.);
  col+=vec3(.62,.84,1.)*exp(-hole*279.);
  col+=ivory*(.19+glow*.65)*g(hole*290.);
  col*=.5+.5*smoothstep(.0,.12,a.y);
  gl_FragColor=vec4(optics(col),1.);
}`

