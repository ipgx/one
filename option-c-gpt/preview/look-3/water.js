import * as T from 'three'
import { shader } from './light.js'

const data = await (await fetch('../data/folds.json')).json()
const folds = data[40][0]
const [M,H,B,A] = folds.reduce((s, row) => s.map((v, i) => v + row[i]), [0,0,0,0])
const miles = B/M, hours = A/H
const mix = (a,b,t) => a + t*(b-a)
const clamp = t => Math.max(0, Math.min(1,t))
const exposure = t => {
  const x = 2*clamp(.5+(mix(miles,hours,t)-.5)/.07)-1
  return (Math.acos(x)-x*Math.sqrt(1-x*x))/Math.PI
}
console.assert(folds.length === 120 && Math.abs(exposure(.5)-.1254923)<1e-6 &&
  exposure(0) === 1 && exposure(1) === 0, 'Check the 40 mph reading')

const canvas = document.querySelector('canvas')
const renderer = new T.WebGLRenderer({canvas, antialias:true, alpha:false})
const mirror = new T.WebGLRenderTarget(1,1)
const scene = new T.Scene()
const eye = 1.6, focal = 840, horizon = 390, sun = 333, radius = 36
const camera = new T.PerspectiveCamera(2*Math.atan(450/focal)*180/Math.PI, 1, .08, 230)
const poolCamera = camera.clone()
const uniforms = {
  pull:{value:0}, light:{value:1}, reflection:{value:mirror.texture},
  cut:{value:new T.Vector2(-1,0)}, size:{value:new T.Vector2()},
  sun:{value:new T.Vector2((horizon-sun)/focal, radius/focal)}
}
const paints = shader(uniforms)
function add(geometry, finish) {
  const mesh = new T.Mesh(geometry, paints[finish])
  scene.add(mesh)
  return mesh
}

// The two ends of each straight ruling travel on different curves.
function ruled(finish, n, profiles) {
  const pos=[], uvs=[], move=[], idx=[]
  for (const profile of profiles) {
    let j = pos.length/3
    for (let i=0; i<=n; i++,j+=2) {
      for(const [x,y,z,dy=0,u=i/n,v=pos.length/3-j] of profile(i/n)) {
        pos.push(x,y,z)
        move.push(dy)
        uvs.push(u,v)
      }
      if (i<n) idx.push(j,j+1,j+2, j+2,j+1,j+3)
    }
  }
  const g = new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  g.setAttribute('lift',new T.Float32BufferAttribute(move,1))
  g.setAttribute('uv',new T.Float32BufferAttribute(uvs,2))
  g.setIndex(idx)
  g.computeVertexNormals()
  return add(g,finish)
}
const point = (x,y,d) => [d*(x-720)/focal,eye+(horizon-y)*d/focal,-d]
const bezier = (a,b,c,d,t) => mix(mix(mix(a,b,t),mix(b,c,t),t),mix(mix(b,c,t),mix(c,d,t),t),t)

// Return above the left shoulder. The hanging edge is 2.6 m away.
function shell(u,v) {
  const x = mix(bezier(-76,-260,660,821,u),bezier(146,-64,910,961,u),v)
  const y = mix(bezier(979,-30,81,-183,u),bezier(593,-139,341,-151,u),v)
  const far=9+3*clamp(u*2.7)
  return point(x,y,mix(2.6,far,v))
}
ruled('vault',200,[u=>[shell(u,0),shell(u,1)]])
ruled('collar',200,[u=>{
  const [x,y,z] = shell(u,1)
  return [[x+.25,y-.24,z],[x,y,z]]
}])
ruled('stone',200,[u=>{
  const [x,y,z] = shell(u,0)
  return [[x-2,y+2,z+.16],[x,y,z]]
}])
ruled('collar',200,[u=>{
  const [x,y,z] = shell(u,0)
  return [[x,y,z+.02],[x-.14,y+.145,z+.02]]
}])

// Brass-edged arc across the close bank. Its distant end meets the water.
function quadrant(u,v) {
  const x=mix(bezier(822,1190,1290,1380,u),bezier(910,1540,1700,1904,u),v)
  const y=mix(bezier(539,351,239,-211,u),bezier(656,600,479,-105,u),v)
  return point(x,y,mix(14,3.5,u)+v*.55)
}
ruled('quadrant',240,[u=>[quadrant(u,0),quadrant(u,1)]])
ruled('collar',240,[u=>{
  const [x,y,z]=quadrant(u,0)
  return [[x,y,z+.019],[x+.22,y-.32,z+.034]]
}])

// Each pitch contains 8,760 vehicle-hours except the last. The top of
// each pair is straight. The folds lean inwards as they meet the pool.
const wings=[], crests=[], flanks=[]
let pitch=0
for(const [m,h,b,a] of folds) {
  const year=h/8760
  const d=12.2+pitch*.55
  const y=eye+(horizon-sun+326*(b/m-.5))*d/focal
  const dy=(a/h-b/m)*326*d/focal
  for(const side of [-1,1]) {
    const bank = p => side===-1 ? 86+510/(1+p*.083)**1.52 : 78+675/(1+p*.034)**1.73
    const r=bank(pitch), width=r-bank(pitch+year)
    const x=r*d/focal, w=width*d/focal
    const corner = (u,v) => {
      const curl = Math.sin(2.9*u)
      const drift = (side===-1 ? -.089 : -.11)*x*curl
      const dx = mix(drift+u*u*.085*x-w*.65, .036*x*curl+u*u*.24*x+w*.32,v)
      const z = d+year*v*.5-(2.3+v*1.1)*u
      return [side*(x+dx),y*(1-u),-z,dy*(1-u),u,v]
    }
    wings.push(u=>[corner(u,0),corner(u,1)])
    const edge = (u,t) => {
      const [x,y,z,dy] = corner(u,0)
      return [[x,y,z,dy,u,0],[x+side*w*.054,y,z+.077*year,dy,u,1]]
    }
    flanks.push(edge)
    crests.push(t=>{
      const p=corner(0,t)
      return [[...p.slice(0,4),t,0],[p[0]+side*w*.054,p[1],p[2]+.077*year,p[3],t,1]]
    })
  }
  pitch+=year
}
ruled('wing',34,wings)
ruled('flank',34,flanks)
ruled('edge',1,crests)

// The sill, the disc and the fixed half mark share one projection.
const distance = 87
const level = eye+(horizon-sun+(miles-.5)*radius/.035)*distance/focal
const rise = (hours-miles)*radius/.035*distance/focal
ruled('sill',88,[u=>{
  const x=(u-.5)*62
  const fall=1-clamp((Math.abs(x)-11)/20)**2
  return [[x,0,-distance,0],[x,level*fall,-distance,rise*fall]]
}])
add(new T.PlaneGeometry(580,360),'sky').position.z=-120

// Low tongue of polished shell stone with a bronze limb.
const center=4.12, deck=.095
const plinth = add(new T.CylinderGeometry(1.84,1.86,deck,240),'table')
plinth.position.set(0,deck/2,-center)
const walk = add(new T.BoxGeometry(2.9,deck-.002,3),'table')
walk.position.set(0,(deck-.002)/2,-1.5)
function disc(r,height,z,finish) {
  const p = add(new T.CylinderGeometry(r,r,height,128),finish)
  p.position.set(0,z+height/2,-center)
}
disc(.43,.03,deck,'bronze')
disc(.36,.043,deck+.03,'base')
disc(.245,.024,deck+.073,'bronze')
const base=deck+.097
function blade(u,v,back=0) {
  const a = mix(-.168,-.012,1-(1-u)**2.4), b=mix(.158,.012,u)
  const x=mix(a,b,v)
  return [x,base+u*.60,-center+.038-.06*v+.045*Math.sin(v*Math.PI)*(1-u)-back*.053,0,v,u]
}
ruled('gnomon',42, Array.from({length:20},(_,i)=>u=>[blade(u,i/20),blade(u,(i+1)/20)]))
ruled('bronze',42,[u=>[blade(u,1),blade(u,1,1)],u=>[blade(u,0),blade(u,0,1)]])
const water = add(new T.PlaneGeometry(220,100),'pool')
water.rotation.x=-Math.PI/2
water.position.z=-49

function resize() {
  const w=innerWidth,h=innerHeight
  renderer.setSize(w,h)
  mirror.setSize(w,h)
  uniforms.size.value.set(w,h)
  for (const cam of [camera,poolCamera]) {
    const sign = cam===camera?1:-1
    cam.setViewOffset(w,h,0,sign*h*(.5-horizon/900),w,h)
    cam.position.y=eye*sign
  }
  draw()
}
function draw() {
  poolCamera.position.x=camera.position.x
  water.visible=false
  renderer.setRenderTarget(mirror)
  renderer.render(scene,poolCamera)
  water.visible=true
  renderer.setRenderTarget(null)
  renderer.render(scene,camera)
}
window.addEventListener('resize',resize)
const reading=document.querySelector('#reading')
const buttons=document.querySelectorAll('button')
const strips=Array.from(document.querySelectorAll('.strip'))
const call=document.querySelector('#call')
const detail=document.querySelector('#detail')
const source=document.querySelector('#source')
const pct=v=>(v*100).toFixed(2)+'%'
let t=0, start, committed=false, frame
function read() {
  document.body.classList.toggle('moved',t>0 || !!start)
  buttons.forEach((b,i)=>b.setAttribute('aria-pressed',i===t))
  document.documentElement.style.setProperty('--t',pct(t))
  canvas.setAttribute('aria-valuenow',Math.round(t*100))
  canvas.setAttribute('aria-valuetext',t===1?'Hours':t===0?'Miles':pct(t)+' of pull')
  strips.forEach((strip,i)=>{
    const [m,h]=data.strips[i]
    strip.previousElementSibling.textContent='1 mi  ·  '+(m/h).toFixed(0)+' mph'
    strip.style.width=mix(7,7*60*h/m,t)+'vh'
  })
  call.textContent=start?'':t===1?'Most miles are on the faster side. Most time is on the slower side.':'Pull the light up to count hours.'
  detail.textContent='Below 40 mph  ·  '+pct(miles)+' of miles'+(committed?'   /   '+pct(hours)+' of hours':'')
  source.textContent='CFRPM v7  ·  2025 PM  ·  '+Math.floor(H/8760)+' full years of driving'+(committed?'  ·  A separate validation run overestimated peak vehicle-hours.':'')
}
function setPull(value) {
  t=clamp(value)
  uniforms.pull.value=t
  uniforms.light.value=exposure(t)
  read()
  draw()
}
function invite() {
  cancelAnimationFrame(frame)
  reading.inert=false
  reading.removeAttribute('aria-hidden')
  document.body.classList.add('ready')
  if(camera.position.x) {camera.position.x=0;draw()}
  read()
}
function release(hold) {
  if(!committed) {
    uniforms.cut.value.set(.14+.61*t,.023+.052*clamp(hold/3000))
    committed=true
  }
  read()
  draw()
}
function tap(value) {
  if(t===value || start) return
  setPull(value)
  release(0)
}
buttons.forEach((b,i)=>b.onclick=()=>tap(i))
canvas.onpointerdown=e=>{
  if(start || e.button!==0) return
  invite()
  start={y:e.clientY,t,id:e.pointerId,time:e.timeStamp}
  canvas.setPointerCapture(e.pointerId)
  read()
}
canvas.onpointermove=e=>{
  if(start?.id===e.pointerId) setPull(start.t+(start.y-e.clientY)/(.4*innerHeight))
}
canvas.onpointerup=e=>{
  if(start?.id!==e.pointerId) return
  const press=start
  start=null
  if(t!==press.t) release(e.timeStamp-press.time)
  else read()
}
canvas.onlostpointercapture=e=>{
  if(start?.id!==e.pointerId) return
  const old=start.t
  start=null
  setPull(old)
}
canvas.onkeydown=e=>{
  invite()
  if(['ArrowUp','ArrowRight','End'].includes(e.key)) tap(1)
  if(['ArrowDown','ArrowLeft','Home'].includes(e.key)) tap(0)
}
canvas.onfocus=invite
function approach(now) {
  const u=clamp((now-250)/3000)
  camera.position.x=-.22*(1-u*u*(3-2*u))
  draw()
  if(u<1) frame=requestAnimationFrame(approach)
}
camera.position.x=-.22
resize()
frame=requestAnimationFrame(approach)
setTimeout(invite,Math.max(0,5000-performance.now()))
