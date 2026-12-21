import * as THREE from 'three'
import * as shader from './surface.js'

const data = await fetch('../data/folds.json').then(r => r.json())
const folds = data[40][0]
const regional = folds.reduce((totals, fold) => totals.map((t,i) => t + fold[i]), [0,0,0,0])
const [M,H,B,T] = regional
const from = B/M, to = T/H
console.assert(folds.length === 120 && (100*from).toFixed(2) === '43.48' && (100*to).toFixed(2) === '60.96')
const canvas = document.querySelector('canvas')
const byId = id => document.getElementById(id)
const renderer = new THREE.WebGLRenderer({canvas,antialias:true})
const camera = new THREE.PerspectiveCamera()
const stage = new THREE.Scene()
const reflection = new THREE.WebGLRenderTarget(1,1)
const waterY = -1.60
const noise = new Uint8Array(512*512)
let seed=427
for (let i=0; i<noise.length; i++) {
  seed = (Math.imul(seed,1664525) + 1013904223) >>> 0
  noise[i] = seed >>> 24
}
const rand = new THREE.DataTexture(noise,512,512,THREE.RedFormat)
rand.magFilter = THREE.LinearFilter
rand.minFilter = THREE.LinearMipmapLinearFilter
rand.wrapS = rand.wrapT = THREE.RepeatWrapping
rand.generateMipmaps = rand.needsUpdate = true
const values = options => Object.fromEntries(Object.entries(options).map(([k,value])=>[k,{value}]))
const uniforms = values({resolution:new THREE.Vector2(), focal:0, rand, opening:1, sill:0, mirror:0, waterY,
  eye:0, pull:0, reflection:reflection.texture, cut:-2, width:0})
function material(frag, extra={}) {
  return new THREE.ShaderMaterial({vertexShader:shader.vertex,fragmentShader:frag,
    uniforms:{...uniforms, ...values(extra)}, side:THREE.DoubleSide})
}

// A strip joins profiles in metres. Each vertex carries the rise from Miles to Hours.
function strip(mat, nx, ny, position, count=1) {
  const xyz=[], rise=[], uv=[], ids=[]
  for(let part=0;part<count;part++) {
    for(let j=0;j<=ny;j++) for(let i=0;i<=nx;i++) {
      const u=i/nx, v=j/ny
      const [x,y,z,dy=0]=position(u,v,part)
      const index=xyz.length/3
      xyz.push(x,y,-z)
      rise.push(dy)
      uv.push(u,v)
      if(i && j) ids.push(index-nx-2,index-1,index,index-nx-2,index,index-nx-1)
    }
  }
  const geo=new THREE.BufferGeometry()
  geo.setAttribute('position',new THREE.Float32BufferAttribute(xyz,3))
  geo.setAttribute('rise',new THREE.Float32BufferAttribute(rise,1))
  geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2))
  geo.setIndex(ids)
  const mesh=new THREE.Mesh(geo,mat)
  mesh.frustumCulled=false
  stage.add(mesh)
  return mesh
}
const mix=THREE.MathUtils.lerp
const clamp=x=>Math.min(1,Math.max(0,x))
function between(keys,x) {
  const i=keys.findIndex(([s])=>s>=x)
  if(i===0) return keys[0][1]
  if(i<0) return keys.at(-1)[1]
  const [a,m]=keys[i-1], [b,n]=keys[i]
  return mix(m,n,(x-a)/(b-a))
}
strip(material(shader.sky),1,1,(u,v)=>[(u-.5)*2200,(v-.5)*1200,448])
const sun=new THREE.Mesh(new THREE.CircleGeometry(11.2,160),new THREE.MeshBasicMaterial({color:0xfff9df}))
sun.position.z=-320
stage.add(sun)
strip(material(shader.horizon),1,1,(u,v)=>[(u-.5)*640,319*(from-.5)-(1-v)*200,319,319*(to-from)])

// The two arrises are at 2.6 and 12 metres. Only the camera moves between them.
function edge(x){
  const a=Math.max(0,.12-x), b=Math.max(0,x-.31)
  return .27-(x-.12)*7/19+15.68*a*a-2.06*b*b+3.75*b**3
}
function shellFront(u,t){
  const x=mix(-.2,.81,u)
  const d=1-t
  const z=2.6-1.15*Math.sin(1.45*d)
  return [(x-.5-.16*d)*1.6*z,(.4-edge(x)+.31*d+.54*d*d)*z,z]
}
strip(material(shader.vault,{section:0}),256,72,shellFront)
strip(material(shader.vault,{section:1}),160,22,(u,t)=>{
  const x=mix(-.2,.81,u)
  const z=2.6+9.4*t
  const y=.4-edge(x) + .05*Math.sin(3.1*t)+.027*t
  return [(x-.5)*1.6*z,y*z,z]
})
strip(material(shader.vault,{section:2}),192,20,(u,t)=>{
  const x=mix(-.22,.68,u)
  const z=12+2.4*t
  const lip=.245-(x-.21)*.37+5.1*Math.max(.18-x,0)**2-1.63*Math.max(0,x-.24)**2
  return [(x-.5)*1.6*z,(.4-lip+.22*t)*z,z]
})

const tips = [[1,.105],[2,.155],[3,.194],[12,.320],[13,.345],[14,.360],[120,.5-.065/1.6]]
function xAt(i,side) {
  return side<0 ? (between(tips,i+1)-.5)*1.6 : .065+.50*(119-i)/119
}
for(const side of [-1,1]) {
  strip(material(shader.years),6,18,(u,v,i)=>{
    const [m,h,b,t]=folds[i]
    const z=12+2.4*(i+(1-u)*h/8760)
    const width=i ? Math.abs(xAt(i-1,side)-xAt(i,side)) : .47
    const [m0,h0,b0,t0] = folds[Math.max(0,i-1)]
    const x=xAt(i,side)+side*(width*(1-u)+(.58*v*v-.024*v)*(1+1.5/(i+1)))
    const turn=i===12 ? (1-u)**15 : (1-u)**2
    const base=mix(b/m,b0/m0,turn), end=mix(t/h,t0/h0,turn)
    const y=.36*(base-.5)-v*.55
    return [x*z,y*z,z,.36*(end-base)*z]
  },folds.length)
}

// The outer stone sweeps round the broken edge, leaving the inner tips exposed.
strip(material(shader.wing),192,42,(u,v)=>{
  const z=3.35+18.5*u**3
  const x=.067+.583*(1-u) + .47*v*v-.11*v+1.05*(1-u)**16
  const y=-.074+.568*(1-u)**1.38+.61*(1-u)**5-1.56*v
  return [x*z,y*z,z,.36*(to-from)*z*(1-u**6)]
})
strip(material(shader.wing),144,36,(u,v)=>{
  const z=3.45+13*u*u
  const x=-.459-.65*(1-u)**1.35-.42*v*v+.058*v
  const y=-.129+.984*(1-u)**2.4-1.08*v
  return [x*z,y*z,z,.36*(to-from)*z*(1-u**5)]
})

const pool=strip(material(shader.water),1,1,(u,v)=>[(u-.5)*60,waterY,1+21*v])
strip(material(shader.ledge),34,96,(u,v)=>{
  const z=6.12-4.3*v*v
  const w=.15*(1-Math.exp(-26*v))+.091*v+.87*Math.max(0,4.34-z)**3
  return [(u-.5)*2*w,waterY+.044-(2*u-1)**16*.046,z]
})
// The blade is a triangular prism with a polished arris.
const corners=[[-.126,4.87],[.044,4.72],[.09,4.96]]
for(const [i,a] of corners.entries()){
  const b=corners[(i+1)%3]
  strip(material(shader.metal,{face:[0,1,.3][i]}),1,1,(u,v)=>{
    const w=1-v*.5
    return [mix(a[0],b[0],u)*w,waterY+.64*v,4.8+(mix(a[1],b[1],u)-4.8)*w]
  })
}

let pull=0, eye=-.22, invited=false, drag=null
function draw(){
  const {x:w,y:h}=uniforms.resolution.value, f=uniforms.focal.value
  const sill = mix(from,to,pull)-.5
  const d = THREE.MathUtils.clamp(sill/.035,-1,1)
  uniforms.pull.value=pull
  uniforms.eye.value=eye
  uniforms.sill.value=sill
  uniforms.opening.value=(Math.acos(d)-d*Math.sqrt(1-d*d))/Math.PI
  for(const mirror of [1,0]){
    uniforms.mirror.value=mirror
    pool.visible=!mirror
    camera.position.set(eye,mirror ? 2*waterY : 0,0)
    camera.projectionMatrix.makePerspective(-.025*w/f,.025*w/f,.025*h/f,-.025*h/f,.05,500)
    camera.projectionMatrix.elements[8]=-2*f*eye/(4.8*w)
    camera.projectionMatrix.elements[9]=mirror ? .2 : -.2
    renderer.setRenderTarget(mirror ? reflection : null)
    renderer.render(stage,camera)
  }
  if(!invited) return
  const measures=['Miles','Hours']
  const committed=uniforms.cut.value>=0
  for(const [i,button] of [byId('miles'),byId('hours')].entries()) {
    button.textContent=measures[i]+(committed?'  '+(100*(i?to:from)).toFixed(2)+'%':'')
    button.setAttribute('aria-pressed',pull===i)
  }
  byId('years').textContent=committed ? Math.floor(H/8760)+' years + part of another' : ''
  byId('cue').textContent=drag?'':pull===1?'Most miles are on the faster side. Most time is on the slower side.':
    pull===0?'Pull the light up to count hours.':''
  byId('crease').style.bottom=(42+30*pull)+'%'
  byId('crease').style.visibility=drag || !committed || !pull ? 'visible' : 'hidden'
  document.querySelectorAll('.strip').forEach((strip,i)=>{
    const [m,h]=data.strips[i]
    strip.querySelector('b').style.width=(6*mix(1,60*h/m,pull))+'vh'
    strip.querySelector('span').textContent=Math.round(m/h)+' mph  ·  '+(pull===1?Math.round(60*h/m)+(i?' minutes':' minute'):'1 mile')
  })
}
function resize(){
  const w=innerWidth,h=innerHeight
  renderer.setSize(w,h)
  reflection.setSize(w,h)
  uniforms.resolution.value.set(w,h)
  uniforms.focal.value=Math.min(h,1.12*w)
  draw()
}
addEventListener('resize',resize)
function invite(){
  invited=true
  byId('instrument').inert=false
  byId('instrument').className='ready'
  draw()
}
function commit(value,start,duration) {
  pull=value
  if(pull!==start && uniforms.cut.value<0) {
    uniforms.cut.value=.24+pull*.61
    uniforms.width.value=.13+.21*clamp(duration/3000)
  }
  draw()
}
canvas.onpointerdown=e=>{
  if(drag || e.button!==0) return
  canvas.setPointerCapture(e.pointerId)
  drag={id:e.pointerId,start:pull,y:e.clientY,time:e.timeStamp}
  invite()
}
canvas.onpointermove=e=>{
  if(drag?.id!==e.pointerId) return
  pull=clamp(drag.start+(drag.y-e.clientY)/(.30*innerHeight))
  draw()
}
canvas.onpointerup=e=>{
  if(drag?.id!==e.pointerId) return
  const {start,time}=drag
  drag=null
  commit(pull,start,e.timeStamp-time)
}
canvas.onpointercancel=e=>{
  if(drag?.id!==e.pointerId) return
  pull=drag.start
  drag=null
  draw()
}
for(const [i,button] of [byId('miles'),byId('hours')].entries()){
  button.onclick=()=>commit(i,pull,0)
}
addEventListener('keydown',e=>{
  if(!invited) invite()
  if(e.key==='ArrowUp'||e.key==='ArrowDown') commit(e.key==='ArrowUp'?1:0,pull,0)
})
resize()
const began=performance.now()
function step(time){
  const t=clamp((time-began)/2400)
  eye=-.22*(1-t*t*(3-2*t))
  draw()
  if(t<1)requestAnimationFrame(step)
}
requestAnimationFrame(step)
setTimeout(invite,Math.max(0,5000-performance.now()))

