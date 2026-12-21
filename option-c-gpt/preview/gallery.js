import * as THREE from 'three'

// The first and eighteenth windows face the blade. The rest line two receding walls.
export function gallery(stage, rand) {
  const windows = Array.from({length:120}, () => new THREE.Vector2())
  const uniforms = {windows:{value:windows}, rand:{value:rand}}
  function surface(nx,ny,count,point,fragment,beam=false) {
    const xyz=[],st=[],ids=[]
    for(let k=0;k<count;k++) {
      for(let j=0;j<=ny;j++) for(let i=0;i<=nx;i++) {
        const [x,y,z]=point(i/nx,j/ny,k)
        const n=xyz.length/3
        xyz.push(x,y,z)
        st.push(i/nx,j/ny,k)
        if(i&&j) ids.push(n-nx-2,n-1,n,n-nx-2,n,n-nx-1)
      }
    }
    const geo=new THREE.BufferGeometry()
    geo.setAttribute('position',new THREE.Float32BufferAttribute(xyz,3))
    geo.setAttribute('cell',new THREE.Float32BufferAttribute(st,3))
    geo.setIndex(ids)
    const material=new THREE.ShaderMaterial({
      uniforms,side:THREE.DoubleSide,fragmentShader:common+fragment,
      vertexShader:`
        attribute vec3 cell;
        varying vec3 p,st;
        void main(){
          p=position;
          st=cell;
          gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
        }`,
      ...(beam && {transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,forceSinglePass:true})
    })
    stage.add(new THREE.Mesh(geo,material))
  }
  surface(120,120,2,(u,v,k)=>{
    const y=-1.556+10*v, t=y-2.28
    const x=1.82+.135*t*t-.047*t+9*u
    const z=2.7-.15*Math.max(0,x-5.05)**2-.31*Math.max(0,-t-1.7)**2
    return [k?-x:x,y,z]
  },mouth)
  surface(22,72,2,(u,v,k)=>{
    const y=-1.556+10*v, t=y-2.28
    const x=1.82+.135*t*t-.047*t+.37*u
    const z=2.7-.31*Math.max(0,-t-1.7)**2
    return [k?-x:x,y,z+(4.5-z)*u]
  },returnWall)
  surface(1,1,1,(u,v)=>[32*u-16,11*v-1.556,4.5],soffit)
  surface(16,48,118,(u,v,k)=>{
    const radius=3.35-.37*Math.sin(Math.PI*u)
    const y=-1.556+(2.056+Math.sqrt(radius/.145))*v
    const x=radius-.145*(y-.5)**2
    return [k%2?-x:x,y,4.5+2.4*((k>>1)+u)]
  },vault)
  surface(1,1,1,(u,v)=>[42*u-21,-1.556, -2.7+201*v],floor)
  surface(1,1,1,(u,v)=>[64*u-32,46*v-4,146],mist)
  surface(1,20,2,(u,v,k)=>{
    const s=k?-1:1
    return [s*(3.6*v+(u-.5)*(.64+1.55*v)), -1.236+3.516*v, -4.8+7.5*v]
  },shafts,true)
  return folds=>{
    folds.forEach(([,h,,t],i)=>{
      const d=THREE.MathUtils.clamp((t/h-.5)/.035,-1,1)
      windows[i].set(d,(Math.acos(d)-d*Math.sqrt(1-d*d))/Math.PI)
    })
  }
}

const common=`
uniform vec2 windows[120];
uniform sampler2D rand;
varying vec3 p,st;
const vec3 flame=vec3(1.,.58,.213);
const vec3 bone=vec3(1.,.896,.714);
const vec3 cold=vec3(.36,.475,.516);
const vec3 fog=vec3(.372,.461,.479);
float g(float a){return exp(-a*a);}
float n(vec2 a){return texture2D(rand,a/512.).r;}
float grain(){return fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5;}
float rock(vec2 a){
  float vein=.55*n(a*vec2(1.,6.))+.29*n(a*vec2(4.,13.))+.16*n(a*vec2(7.,51.));
  float pores=n(a*vec2(51.,106.)+2.5*vein);
  float grit=n(a*131.);
  return .42+.76*vein+.46*grit-.41*smoothstep(.68,.98,pores)
        +.22*smoothstep(.78,.91,grit)-.21*g((vein-.38)*96.);
}
vec3 aperture(vec3 c,vec2 q,vec2 cut) {
  float r=length(q), f=max(.003,fwidth(r));
  float lit=smoothstep(cut.x-f,cut.x+f,q.y);
  vec3 inside=vec3(.009,.019,.023)+cold*(.03+.065*q.y)+.16*flame*cut.y;
  inside+=bone*.12*g((r-.968)*70.);
  inside+=bone*.59*g((q.y-cut.x)*75.);
  c=mix(c,mix(inside,vec3(1.45,1.21,.88),lit),1.-smoothstep(1.-f,1.+f,r));
  c+=bone*(.26+.49*cut.y)*g((r-1.)*62.);
  c+=cut.y*flame*(.74*g((r-1.)*3.7)+.45*g(r*.66));
  return c;
}
`

const mouth=`
void main(){
  vec2 cut=windows[st.z<.5?0:17];
  vec2 q=(vec2(abs(p.x),p.y)-vec2(3.6,2.28))/1.08;
  float r=length(q);
  float x=st.x*9.;
  float foot=p.y+1.556;
  float lift=.7+.3*smoothstep(0.,3.,foot);
  float edge=g(x*3.)+.43*g((x-.23)*44.);
  float w=x+.41*max(0.,-q.y-1.2)*max(0.,-q.y-1.2);
  float rib=fract(w*1.74);
  float seam=fract(w*12.6);
  float curve=g((r-1.24)*5.);
  vec3 c=cold*(.065+.36*g(w*.5)+.32*edge+.24*curve);
  c+=bone*(edge*.42+.69*g(x*48.)+.22*g((r-1.185)*82.));
  c+=flame*cut.y*(.81*g(r*.55)+.32*g((r-1.25)*3.));
  c*=.72+.31*rib-.51*g((rib-.09)*17.)+.34*g((rib-.16)*27.);
  c*=.87+.13*seam;
  c=mix(c,cold*(.22+.74*curve+.18*q.y)+flame*cut.y*.48,1.-smoothstep(1.22,1.25,r));
  c+=bone*(.16*g((r-1.22)*139.)+.11*g((r-1.03)*107.));
  c*=1.-.71*g((r-1.15)*47.)-.66*g((r-1.075)*54.);
  c+=bone*.21*g((r-1.135)*78.);
  c+=bone*(.09+.26*cut.y)*g((rib-.17)*46.)*g((w-1.1)*.69);
  c*=rock(vec2(x,p.y)+.27*p.z)*lift;
  c*=.62+.38*smoothstep(.02,.25,foot);
  c+=bone*(.09+.5*cut.y)*g((foot-.04)*82.);
  c=aperture(c,q,cut);
  gl_FragColor=vec4(c+grain()*.041,1.);
}`

const returnWall=`
void main(){
  vec3 c=mix(cold*.15,bone*.85,exp(-10.*st.x));
  c+=flame*windows[st.z<.5?0:17].y*.24*g(st.x*3.);
  c*=rock(vec2(p.z,p.y))*(.69+.32*fract(st.x*12.));
  gl_FragColor=vec4(c+grain()*.037,1.);
}`

const soffit=`
void main(){
  float d=abs(p.x)-3.35+.145*(p.y-.5)*(p.y-.5);
  if(d<0.) discard;
  vec3 c=cold*(.12+.56*g(d*1.6));
  c*=.72+.29*fract(d*6.);
  c+=bone*(.47*g(d*67.)+.17*g((d-.14)*56.));
  gl_FragColor=vec4(c*rock(p.xy)+grain()*.032,1.);
}`

const vault=`
void main(){
  int k=int(st.z+.5);
  vec2 cut=windows[k<16?k+1:k+2];
  float u=st.x;
  vec2 q=vec2((u-.29)*2.4,p.y-.58)/.61;
  float light=pow(1.-u,1.65);
  vec3 c=mix(vec3(.017,.037,.046),cold,light*.71);
  c+=bone*(.25*g((u-.06)*22.)+.52*g((u-.025)*95.));
  c+=flame*cut.y*(.27+.72*light)*g(q.y*.42);
  c*=rock(vec2(p.z,p.y));
  c*=.62+.38*smoothstep(.0,.7,p.y+1.556);
  c=aperture(c,q,cut);
  c=mix(c,fog,smoothstep(9.,160.,p.z)*.81);
  gl_FragColor=vec4(c+grain()*.04,1.);
}`

const floor=`
void main(){
  vec2 q=p.xz;
  float d=abs(p.x);
  float z=p.z;
  float veins=n(q*vec2(4.,21.));
  vec3 c=vec3(.074,.11,.125);
  c+=cold*g((d-2.7)*1.8)*.27*smoothstep(-2.7,1.,z);
  c+=cold*(.4*g((d-1.)*.79)+.14*veins)*smoothstep(-1.,5.,z);
  for(int side=0;side<2;side++){
    float s=side==0?1.:-1.;
    float w=windows[side*17].y;
    c+=flame*w*(.29*g((p.x-s*4.1)*.65)+.23*g((p.x-s*3.6)*3.5))*g((z-1.9)*.54);
    float row=(z-4.5)/2.4;
    int i=int(floor(row));
    for(int j=-1;j<=1;j++){
      int k=2*(i+j)+side;
      if(k<0||k>=118) continue;
      float delta=row-float(i+j)-.29;
      float spread=.86+.2*clamp(z/30.,0.,1.);
      float beam=windows[k<16?k+1:k+2].y;
      c+=beam*(flame*.59+bone*.36)*g((delta+(veins-.5)*.09)*4./spread)*g((s*p.x-1.38)*.58);
    }
  }
  c*=.65+.45*rock(q)+.28*(veins-.5);
  c=mix(c,fog,smoothstep(9.,160.,z)*.81);
  gl_FragColor=vec4(c+grain()*.032,1.);
}`

const mist=`void main(){ gl_FragColor=vec4(fog+grain()*.028,1.); }`

const shafts=`
void main(){
  float w=windows[st.z<.5?0:17].y;
  float s=st.x-.5, y=st.y;
  float dust=.66+.33*n(vec2(s*32.,y*2.))+.25*n(vec2(s*160.,y*7.));
  float v=g(s*2.4)*(1.-smoothstep(.35,.5,abs(s)));
  gl_FragColor=vec4(flame*w*v*dust*(.34+.55*pow(y,2.)),smoothstep(.0,.13,y));
}`
