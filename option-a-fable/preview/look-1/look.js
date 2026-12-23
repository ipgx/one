// Look 1 of the preview, Option A: the first sight and the stroke, led by mass and material.
// The body is one hung surface with a computed thickness. Four passes read it: the tissue along each ray of the eye (added up, so the near wall and
// the far wall both count) with the sunlight each layer lets through; the nearest layer alone, so that it can stand in front of the rest; the nearest
// wet surface; and a plan of height and thickness that the sunlight is marched through. One pass then composes sky, water, mirror and body.
// Nothing glows: every colour is sunlight the tissue did not spend.
import * as THREE from 'three';

const [land, body] = await Promise.all(['land.json', 'body.json'].map(f => fetch('../data/' + f).then(r => r.json())));
const X = body.X, Y = body.Y, nV = X.length, nE = body.A.length, F = body.faces, nF = F.length / 6, S10 = body.snaps[10];
const hung = h => 100 * (1 - Math.exp(-Math.max(h, 0) / 200));   // red team W1a: half the checked height after the ceiling
const low = body.foods[0], EXT = 150, NW = 64, EW = 128, DEG = Math.PI / 180, SOFT_END = 34, TS = 5.75;   // optical depth per unit of cross-section, with a film of 0.10

// ---- the body's state: what is shown moves from one computed state to the next ----
const state = () => ({ r: Float32Array.from(S10.rT, v => v / 100), rT: Float32Array.from(S10.rT, v => v / 100), z: Float32Array.from(S10.HT, hung) });
const shown = state(), from = state(), to = state();
let t0 = -1e9, dirty = true, step = 10, moving = false;
let flow = new Float32Array(nE), flowT = flow;

const inc = Array.from({ length: nV }, () => []); for (let e = 0; e < nE; e++) { inc[body.A[e]].push(e); inc[body.B[e]].push(e); }
const sides = new Uint8Array(nE); for (let i = 0; i < F.length; i += 6) for (let j = 3; j < 6; j++) sides[F[i + j]]++;
const rim = new Float32Array(nV).fill(1); for (let e = 0; e < nE; e++) if (sides[e] < 2) rim[body.A[e]] = rim[body.B[e]] = 0;   // drawn: the sheet thins to nothing at the land's edge, over three cells
for (const [edge, next] of [[0, 0.375], [0.375, 0.75]]) for (let e = 0; e < nE; e++) { const a = body.A[e], b = body.B[e]; if (rim[a] === edge && rim[b] === 1) rim[b] = next; else if (rim[b] === edge && rim[a] === 1) rim[a] = next; }

const tex = (n, w) => new THREE.DataTexture(new Float32Array(w * Math.ceil(n / w) * 4), w, Math.ceil(n / w), THREE.RGBAFormat, THREE.FloatType);
const tNodeA = tex(nV, NW), tNodeB = tex(nV, NW), tLvl = tex(nV, NW), tLvlT = tex(nV, NW), tEdge = tex(nE, EW), tEdgeT = tex(nE, EW);
for (let v = 0; v < nV; v++) { tNodeA.image.data[4 * v] = X[v]; tNodeA.image.data[4 * v + 1] = Y[v]; tNodeA.image.data[4 * v + 3] = rim[v]; }

function derive(r, q, lvl, edge) {
  let mean = 0;
  for (let e = 0; e < nE; e++) {
    edge[4 * e] = r[e] * r[e];
    edge[4 * e + 1] = q[e];
    mean += r[e] * r[e];
  }
  for (let v = 0; v < nV; v++) {
    let a = 0;
    for (const e of inc[v]) a += edge[4 * e];
    lvl[4 * v] = a / inc[v].length;
  }
  return mean / nE;
}

// Fit the logarithmic drop to the first ring. The residual at every measured node stays intact.
const logR = (x, y) => Math.log1p(((x - X[low]) ** 2 + (y - Y[low]) ** 2) / 3.6);
const logNode = X.map((x, i) => logR(x, Y[i]));
const ring = inc[low].map(e => body.A[e] === low ? body.B[e] : body.A[e]);
function hang(z) {   // every node at its computed height, and the surface's normal there
  const A = tNodeA.image.data, N = tNodeB.image.data; N.fill(0);
  U.uDrop.value = ring.reduce((sum, v) => sum + z[v] / logNode[v], 0) / ring.length;
  for (let v = 0; v < nV; v++) A[4 * v + 2] = z[v];
  for (let i = 0; i < F.length; i += 6) { const a = F[i], b = F[i + 1], c = F[i + 2], ux = X[b] - X[a], uy = Y[b] - Y[a], uz = z[b] - z[a], vx = X[c] - X[a], vy = Y[c] - Y[a], vz = z[c] - z[a];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; if (nz < 0) { nx = -nx; ny = -ny; nz = -nz; }
    for (const n of [a, b, c]) { N[4 * n] += nx; N[4 * n + 1] += ny; N[4 * n + 2] += nz; } }
  for (let v = 0; v < nV; v++) { const l = Math.hypot(N[4 * v], N[4 * v + 1], N[4 * v + 2]) || 1; N[4 * v] /= l; N[4 * v + 1] /= l; N[4 * v + 2] /= l; }
}

// ---- the eye, the sun ----
const sunAz = 251 * DEG, sunEl = 30 * DEG, viewAz = sunAz + 20 * DEG;   // the eye arrives looking 20 degrees to the right of the sun
const sun = new THREE.Vector3(Math.sin(sunAz) * Math.cos(sunEl), Math.cos(sunAz) * Math.cos(sunEl), Math.sin(sunEl));
const eye = new THREE.Vector3(X[low] - 62 * Math.sin(viewAz), Y[low] - 62 * Math.cos(viewAz), 2.2);
const cam = new THREE.PerspectiveCamera(62, 1, 0.05, 4000); cam.up.set(0, 0, 1);
const aim = () => { cam.position.copy(eye); cam.lookAt(eye.x + Math.sin(viewAz) * Math.cos(6 * DEG), eye.y + Math.cos(viewAz) * Math.cos(6 * DEG), eye.z + Math.sin(6 * DEG)); cam.updateMatrixWorld(); };

const canvas = document.getElementById('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true }); renderer.autoClear = false;
const SIG = new THREE.Vector3(0.16, 0.27, 0.8).multiplyScalar(1.78);   // what a km of tissue spends of red, green and blue: blue first
const U = {
  tNodeA: { value: tNodeA }, tNodeB: { value: tNodeB }, tLvl: { value: tLvl }, tEdge: { value: tEdge }, tPlan: { value: null },
  uFlip: { value: 1 }, uEye: { value: new THREE.Vector3() }, uSun: { value: sun }, uLow: { value: new THREE.Vector2(X[low], Y[low]) }, uTop: { value: 30 }, uTime: { value: 0 },
  uTS: { value: TS }, uDrop: { value: 0 }, uSwell: { value: 0.026 }, uBump: { value: 0.24 }, uGrain: { value: new THREE.Vector2(0.12, 0.92) },
  uSig: { value: SIG }, uSunE: { value: 3.2 }, uPh: { value: new THREE.Vector3(0.30, 0.45, 0.9) },
  uAir: { value: new THREE.Vector3() }, uHaze: { value: 330 }, uRes: { value: new THREE.Vector2() },
};

// ---- the body: one patch for each mesh triangle, rounded through its nodes in the vertex shader ----
const SUB = 6, bary = [], idx = [], row = i => i * (SUB + 1) - i * (i - 1) / 2;
for (let i = 0; i <= SUB; i++) for (let j = 0; j <= SUB - i; j++) bary.push(i / SUB, j / SUB, (SUB - i - j) / SUB);
for (let i = 0; i < SUB; i++) for (let j = 0; j < SUB - i; j++) { idx.push(row(i) + j, row(i + 1) + j, row(i) + j + 1); if (j < SUB - i - 1) idx.push(row(i + 1) + j, row(i + 1) + j + 1, row(i) + j + 1); }
const geo = new THREE.InstancedBufferGeometry(); geo.instanceCount = nF;
geo.setAttribute('position', new THREE.Float32BufferAttribute(bary, 3)); geo.setIndex(idx);
const aN = new Float32Array(nF * 3), aE = new Float32Array(nF * 3); for (let f = 0; f < nF; f++) for (let j = 0; j < 3; j++) { aN[3 * f + j] = F[6 * f + j]; aE[3 * f + j] = F[6 * f + 3 + j]; }
geo.setAttribute('aN', new THREE.InstancedBufferAttribute(aN, 3)); geo.setAttribute('aE', new THREE.InstancedBufferAttribute(aE, 3));

const VARY = `varying vec3 vW, vNrm, vB; varying float vS, vM; flat varying vec3 vVe, vFlow, vE1, vE2;`;
const VS = `attribute vec3 aN, aE; uniform sampler2D tNodeA, tNodeB, tLvl, tEdge; uniform float uFlip, uDrop; uniform vec2 uLow; ${VARY}
  float profile(vec2 d) { return log(1.0 + dot(d,d) / 3.6); }
  ivec2 at(float i, int w) { int k = int(i + 0.5); return ivec2(k % w, k / w); }
  void main() {
    ivec2 i0 = at(aN.x, ${NW}), i1 = at(aN.y, ${NW}), i2 = at(aN.z, ${NW});
    vec4 a0 = texelFetch(tNodeA, i0, 0), a1 = texelFetch(tNodeA, i1, 0), a2 = texelFetch(tNodeA, i2, 0);
    vec3 n0 = texelFetch(tNodeB, i0, 0).xyz, n1 = texelFetch(tNodeB, i1, 0).xyz, n2 = texelFetch(tNodeB, i2, 0).xyz;
    vec2 l0 = texelFetch(tLvl, i0, 0).xy, l1 = texelFetch(tLvl, i1, 0).xy, l2 = texelFetch(tLvl, i2, 0).xy;
    vec3 b = position, p = b.x * a0.xyz + b.y * a1.xyz + b.z * a2.xyz;
    vec2 d = p.xy - uLow;
    vec3 logAt = vec3(profile(a0.xy-uLow), profile(a1.xy-uLow), profile(a2.xy-uLow));
    float w = 1.0 - smoothstep(4.0, 13.0, length(d));
    p.z += w * uDrop * (profile(d) - dot(b, logAt));
    vec3 slope = vec3(-2.0 * d * uDrop / (3.6 + dot(d,d)), 1.0);
    vW = p; vNrm = mix(b.x*n0 + b.y*n1 + b.z*n2, normalize(slope), w); vB = b;
    vec2 t0 = texelFetch(tEdge, at(aE.x, ${EW}), 0).xy;
    vec2 t1 = texelFetch(tEdge, at(aE.y, ${EW}), 0).xy;
    vec2 t2 = texelFetch(tEdge, at(aE.z, ${EW}), 0).xy;
    vVe = vec3(t0.x, t1.x, t2.x); vFlow = vec3(t0.y, t1.y, t2.y);
    vS = dot(b, vec3(l0.x, l1.x, l2.x)); vM = dot(b, vec3(a0.w, a1.w, a2.w));
    vE1 = a1.xyz - a0.xyz; vE2 = a2.xyz - a0.xyz;
    #if MODE == 2
      gl_Position = vec4(p.xy / ${EXT}.0, 0.0, 1.0);
    #else
      gl_Position = projectionMatrix * viewMatrix * vec4(p.xy, p.z * uFlip, 1.0);
    #endif
  }`;
// km of tissue between p and the sun: the plan of the body (height, tissue, normal) marched along the sun's ray
const MARCH = `uniform sampler2D tPlan; uniform vec3 uSun; uniform float uTop;
  float sunTau(vec3 p) {
    float dz = (uTop - p.z) / 24.0; if (dz <= 0.0) return 0.0;
    vec3 st = uSun * (dz / uSun.z), q = p + uSun * 3.3;
    vec4 h = texture2D(tPlan, q.xy / ${2 * EXT}.0 + 0.5);
    float s0 = clamp((q.z - h.x) / 1.6, -1.0, 1.0), acc = 0.0;
    for (int i = 0; i < 24; i++) {
      q += st; h = texture2D(tPlan, q.xy / ${2 * EXT}.0 + 0.5);
      float s1 = clamp((q.z - h.x) / 1.6, -1.0, 1.0);
      acc += abs(s1 - s0) * 0.5 * h.y / max(abs(dot(vec3(h.zw, sqrt(max(1.0 - dot(h.zw, h.zw), 0.0))), uSun)), 0.25);
      s0 = s1;
    }
    return acc;
  }`;
// MODE 0: every layer, added. 3: the nearest layer only. 1: the nearest surface. 2: the plan.
const FS = `uniform float uTS, uSwell, uTime, uBump, uSunE; uniform vec2 uLow, uGrain; uniform vec3 uEye, uSig, uPh; ${VARY}
  #if MODE == 0 || MODE == 3
    ${MARCH}
  #endif
  float h21(vec2 p) { p = fract(p * vec2(0.12334, 0.45621)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float vn(vec2 p, float wrap) {   // value noise whose first coordinate closes on itself
    vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); float x0 = mod(i.x, wrap), x1 = mod(i.x + 1.0, wrap);
    return mix(mix(h21(vec2(x0, i.y)), h21(vec2(x1, i.y)), f.x), mix(h21(vec2(x0, i.y + 1.0)), h21(vec2(x1, i.y + 1.0)), f.x), f.y) - 0.5;
  }
  float tissue(vec3 N, out float relief) {   // km of tissue across the body here: the sheet, and the vessels that stand out of it
    vec3 b = vB, w = 2.0 * b.xxy * b.yzz;
    float section = (1.0 - 0.88 * dot(w,vec3(1.0))) * vS + 0.88 * dot(w, vVe.xzy);
    // Grains shuttle inside each tube. Travel is proportional to the RMS current through it.
    vec3 len = vec3(length(vE1), length(vE2 - vE1), length(vE2));
    vec3 across = b.zxy * length(cross(vE1,vE2)) / len;
    vec3 along = vec3(b.y,b.z,b.z) / max(vec3(1e-4), 1.0 - b.zxy);
    vec3 travel = min(vec3(0.38), 4.0 * vFlow) * sin(uTime * 3.141593);
    vec3 phase = (along - 0.5 - travel) * len;
    float pix = max(0.01, length(fwidth(vW)));
    vec3 speck = exp(-(across*across + phase*phase*0.38) / (0.003 + pix*pix));
    float grainFlow = dot(speck, smoothstep(vec3(0.001), vec3(0.024), vFlow)) * 0.003 / (0.003 + pix*pix);
    // drawn, not computed: a slow swell, a fine grain, and fibres that run down the slope and are as strong as the slope is steep
    vec2 o = vW.xy - uLow; float rr = length(o), th = atan(o.y, o.x) / 6.2831853 + 0.5, px = length(dFdx(vW.xy)) + length(dFdy(vW.xy));
    float grain = vn(vW.xy * 0.33 + 4.0, 1e4) + 0.7 * vn(vW.xy * 1.1, 1e4) * clamp(0.45 / px - 0.5, 0.0, 1.0) + 0.4 * vn(vW.xy * 3.7 + 9.0, 1e4) * clamp(0.135 / px - 0.5, 0.0, 1.0);
    // Fine longitudinal fibres in the film. Converge with the pressure field and fold with its slope.
    vec2 P = vec2(th*36.0, log(1.0+rr)*2.0 + vW.z*0.12);
    float bend = vn(P,36.0) + 0.28*vn(P*3.0,108.0) + 0.13*vn(P*7.0,252.0);
    P.x += bend * 0.72;
    float f0 = vn(P*vec2(3,1),108.0);
    float f1 = vn(P*vec2(12,2),432.0);
    float f2 = vn(P*vec2(43,7),1548.0);
    float mask = 1.0 - smoothstep(0.015,0.095,fwidth(P.x));
    float fibre = 0.39*f0 + mask*(0.30*f1 + (1.0-smoothstep(0.006,0.026,fwidth(P.x)))*0.23*f2);
    float thread = smoothstep(0.32,0.48,abs(f1)) * mask;
    float load = dot(vFlow, 2.0*w.xzy);
    float swell = 1.0 + uSwell * sin(rr * 0.11 - uTime * 3.1416);
    float m = smoothstep(0.0, 1.0, vM);
    float tex = uGrain.x * grain + uGrain.y * (fibre + 0.19*bend + thread*0.10);
    tex *= 0.8 + 0.2 * smoothstep(0.0,0.35,N.z);
    tex += smoothstep(0.005,0.04,load) * 0.05;
    relief = (0.45 * section + 0.10 * tex + grainFlow * 0.012) * m;
    return uTS * (0.10 + section) * max(0.15,swell + tex + 0.7 * grainFlow) * m;
  }
  void main() {
    vec3 N = normalize(vNrm), V = uEye - vW; float dist = length(V); V /= dist; float relief, t = tissue(N, relief);
    #if MODE == 0 || MODE == 3
      float path = min(t / max(abs(dot(N, V)), 0.105), 40.0), cs = max(dot(-V, uSun), 0.0);
      float ph = uPh.x + uPh.y * cs * cs + uPh.z * pow(cs, 16.0);                                          // tissue scatters forward: it is brightest between the eye and the sun
      vec3 lit = uSunE * (vec3(1.0, 0.96, 0.88) * exp(-uSig * sunTau(vW)) * abs(dot(N, uSun)) + vec3(0.11, 0.13, 0.15));   // the sunlight that reaches this layer through whatever is above it, and the light of the sky
      gl_FragColor = vec4(lit * ph * (1.0 - exp(-0.9 * path)) * exp(-uSig * path), path);             // what it lets through toward the eye; and the km of tissue
    #elif MODE == 1
      if (dot(N, V) < 0.0) N = -N;
      vec3 dx = dFdx(vW), dy = dFdy(vW); float k = (1.0 - smoothstep(0.04,0.26,length(dx)+length(dy))) * uBump;
      vec3 r1 = cross(dy, N), r2 = cross(N, dx); float det = dot(dx, r1);
      N = normalize(abs(det) * N - sign(det) * k * (dFdx(relief) * r1 + dFdy(relief) * r2));               // the relief, from the thickness itself
      gl_FragColor = vec4(N.xy, dist, 1.0);
    #else
      gl_FragColor = vec4(vW.z, t, N.xy);
    #endif
  }`;
const flat = { blending: THREE.NoBlending }, add = { blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, depthTest: false, depthWrite: false };
const mat = (MODE, more) => new THREE.ShaderMaterial({ uniforms: U, vertexShader: VS, fragmentShader: FS, defines: { MODE }, side: THREE.DoubleSide, ...more });
const mAll = mat(0, add), mNear = mat(3, flat), mSurf = mat(1, flat), mPlan = mat(2, { ...flat, depthTest: false, depthWrite: false });
const bodyMesh = new THREE.Mesh(geo, mAll); bodyMesh.frustumCulled = false; const bodyScene = new THREE.Scene(); bodyScene.add(bodyMesh);

// ---- the ground: the roads that were built, in graphite at their own width; the owner's plates in blue; the land ----
const gp = [], go = [], gk = [], gc = [], gi = [];
const seg = (x0, y0, x1, y1, w, c) => { const n = gp.length / 3; for (const [ax, ay, bx, by, f] of [[x0, y0, x1, y1, 1], [x1, y1, x0, y0, -1]]) for (const s of [-1, 1]) { gp.push(ax, ay, 0); go.push(bx, by, 0); gk.push(s * f, w); gc.push(...c); } gi.push(n, n + 1, n + 2, n + 1, n + 3, n + 2); };
for (const g of land.roads) { const f = g.cls === 'freeway', w = (f ? 0.025 : g.cls === 'arterial' ? 0.018 : g.cls === 'collector' ? 0.011 : 0.008) + 0.005 * g.lanes, c = [0.03, 0.026, 0.024, f ? 0.95 : g.cls === 'arterial' ? 0.9 : 0.8];
  for (const l of g.lines) for (let i = 0, x = 0, y = 0, px, py; i < l.length; i += 2) { px = x; py = y; x += l[i]; y += l[i + 1]; if (i) seg(px / 100, py / 100, x / 100, y / 100, w, c); } }
const BLUE = [0.07, 0.25, 0.85, 0.95];   // the only blue in the world
for (const w of land.works) {
  if (w.shape === 'ring') for (let i = 0; i < 96; i++) { const a = i / 96 * 2 * Math.PI, b = (i + 1) / 96 * 2 * Math.PI, r = w.d_km / 2; seg(w.x + r * Math.cos(a), w.y + r * Math.sin(a), w.x + r * Math.cos(b), w.y + r * Math.sin(b), 0.09, BLUE); }
  else { const x0 = w.x - w.w_km / 2, x1 = w.x + w.w_km / 2, y0 = w.y - w.h_km / 2, y1 = w.y + w.h_km / 2; seg(x0, y0, x1, y0, 0.09, BLUE); seg(x1, y0, x1, y1, 0.09, BLUE); seg(x1, y1, x0, y1, 0.09, BLUE); seg(x0, y1, x0, y0, 0.09, BLUE); } }
const gg = new THREE.BufferGeometry(); gg.setAttribute('position', new THREE.Float32BufferAttribute(gp, 3)); gg.setAttribute('aO', new THREE.Float32BufferAttribute(go, 3));
gg.setAttribute('aK', new THREE.Float32BufferAttribute(gk, 2)); gg.setAttribute('aC', new THREE.Float32BufferAttribute(gc, 4)); gg.setIndex(gi);
const ground = new THREE.Mesh(gg, new THREE.ShaderMaterial({ uniforms: { uRes: U.uRes }, side: THREE.DoubleSide, depthTest: false, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
  vertexShader: `attribute vec3 aO; attribute vec2 aK; attribute vec4 aC; uniform vec2 uRes; varying vec4 vC;
    void main() {   // a ribbon as wide as the road, and never thinner than a hair
      mat4 pv = projectionMatrix * viewMatrix; vec2 dir = normalize(aO.xy - position.xy + 1e-6); vec3 n = vec3(-dir.y, dir.x, 0.0) * aK.y * 0.5;
      vec4 c = pv * vec4(position, 1.0), c1 = pv * vec4(position + n, 1.0), c2 = pv * vec4(position - n, 1.0), co = pv * vec4(aO, 1.0);
      vec2 s1 = c1.xy / c1.w * uRes * 0.5, s2 = c2.xy / c2.w * uRes * 0.5; float wpx = distance(s1, s2);
      vec2 sn = wpx > 1e-3 ? (s1 - s2) / wpx : vec2(0.0, 1.0);
      c.xy += sn * aK.x * max(wpx * 0.5, 0.65) * 2.0 / uRes * c.w;
      vC = vec4(aC.rgb, aC.a * clamp(wpx / 1.3, 0.3, 1.0) * (aC.b > 0.5 ? 1.0 : exp(-c.w / 55.0)) * step(0.02, min(c.w, co.w))); gl_Position = c;
    }`,
  fragmentShader: `varying vec4 vC; void main() { gl_FragColor = vec4(vC.rgb * vC.a, vC.a); }` }));
ground.frustumCulled = false; const groundScene = new THREE.Scene(); groundScene.add(ground);

const lc = document.createElement('canvas'); lc.width = lc.height = 1024; { const g = lc.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, 1024, 1024); g.fillStyle = '#fff'; g.filter = 'blur(1.5px)';
  for (const k of land.counties) { g.beginPath(); for (let i = 0; i < k.ring.length; i += 2) g.lineTo((k.ring[i] / (2 * EXT) + 0.5) * 1024, (0.5 - k.ring[i + 1] / (2 * EXT)) * 1024); g.closePath(); g.fill(); } }
const tLand = new THREE.CanvasTexture(lc);

// ---- the composite ----
const rt = (w, h, o) => new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, depthBuffer: false, ...o });
const rtAll = rt(4, 4, { samples: 4 }), rtAllM = rt(4,4), rtNear = rt(4, 4, { samples: 4, depthBuffer: true }), rtNearM = rt(4,4,{depthBuffer:true}), rtSurf = rt(4,4,{depthBuffer:true}), rtSurfM = rt(4,4,{depthBuffer:true});
const rtPlan = rt(1024, 1024), rtGround = rt(4, 4, { samples: 4, type: THREE.UnsignedByteType });
U.tPlan.value = rtPlan.texture;
const tri = new THREE.BufferGeometry(); tri.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
const comp = new THREE.Mesh(tri, new THREE.ShaderMaterial({ depthTest: false, depthWrite: false,
  uniforms: { uEye: U.uEye, uSun: U.uSun, uTop: U.uTop, tPlan: U.tPlan, uSig: U.uSig, uSunE: U.uSunE, uAir: U.uAir, uHaze: U.uHaze, uInvVP: { value: new THREE.Matrix4() },
    tAll: { value: rtAll.texture }, tNear: { value: rtNear.texture }, tAllM: { value: rtAllM.texture }, tNearM: { value: rtNearM.texture }, tSurf: { value: rtSurf.texture }, tSurfM: { value: rtSurfM.texture }, tGround: { value: rtGround.texture }, tLand: { value: tLand },
    uTime: U.uTime, uExpo: { value: 0.62 }, uSheen: { value: 0.24 }, uFp: { value: 2.4 }, uVig: { value: 0.36 } },
  vertexShader: `varying vec2 vp; void main() { vp = position.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }`,
  fragmentShader: `uniform mat4 uInvVP; uniform vec3 uEye, uSig, uAir; uniform sampler2D tAll, tNear, tAllM, tNearM, tSurf, tSurfM, tGround, tLand; uniform float uTime, uExpo, uSheen, uHaze, uSunE, uFp, uVig; varying vec2 vp;
    ${MARCH}
    const vec3 HOR = vec3(4.5, 4.2, 3.7), ZEN = vec3(0.10, 0.31, 0.45), SUNC = vec3(1.0, 0.96, 0.88), LAND = vec3(0.24, 0.53, 0.63), SEA = vec3(0.045, 0.15, 0.19);
    vec3 sky(vec3 d) {   // the open sky and the sun in it
      float e = max(d.z, 0.0), s = max(dot(normalize(vec3(d.xy, e)), uSun), 0.0);
      float horizon = pow(max(dot(normalize(d.xy),normalize(uSun.xy)),0.0),7.0);
      return mix(HOR*vec3(0.83,0.91,1.0), ZEN, 0.44 + 0.55 * pow(e, 0.36)) + horizon*exp(-e*5.0)*vec3(2.2,1.5,0.82) + SUNC * (smoothstep(0.99942, 0.9997, s) * 160.0 + pow(s, 400.0) * 3.1 + pow(s, 24.0) * 0.6 + pow(s, 4.0) * 0.35);
    }
    float salt(vec2 p) {
      vec3 s = fract(p.xyx * vec3(0.1031,0.11369,0.13787));
      s += dot(s,s.yzx + 19.19); return fract((s.x + s.y)*s.z);
    }
    float wave(vec2 p) {
      vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
      return mix(mix(salt(i),salt(i+vec2(1,0)),f.x),
                 mix(salt(i+vec2(0,1)),salt(i+1.0),f.x),f.y) - 0.5;
    }
    float edge(vec3 o, vec3 d) {   // km of the hall's air along a ray: to the edge of the land's box
      vec2 t = (sign(d.xy) * vec2(105.0, 113.0) - o.xy) / (d.xy + sign(d.xy) * 1e-5 + 1e-6); return clamp(min(t.x, t.y), 0.0, 300.0);
    }
    vec3 air(vec3 c, float km) {
      float far = smoothstep(60.0,205.0,km);
      return mix(mix(uAir,vec3(0.99,0.74,0.48),far), c, exp(-km / uHaze));
    }   // the air under the sheet is lit through it
    vec3 over(vec3 bg, vec4 all, vec4 near) {   // the nearest layer of tissue stands in front of everything else the ray crossed
      vec4 back = max(all - near, 0.0); return (bg * exp(-uSig * back.a) + back.rgb) * exp(-uSig * near.a * 1.6) + near.rgb;
    }
    void main() {
      vec2 uv = vp * 0.5 + 0.5; vec4 a = uInvVP * vec4(vp, -1.0, 1.0), b = uInvVP * vec4(vp, 1.0, 1.0); vec3 d = normalize(b.xyz / b.w - a.xyz / a.w), col; float far = edge(uEye, d);
      if (d.z >= 0.0) col = sky(d);
      else {
        float t = uEye.z / -d.z; vec3 p = uEye + d * t; vec2 gu = p.xy / ${2 * EXT}.0 + 0.5; far = min(far, t);
        float on = texture2D(tLand, gu).r * step(abs(gu.x - 0.5), 0.5) * step(abs(gu.y - 0.5), 0.5);
        // A fine wind breaks the reflected rays into horizontal facets. Keep the contact sharp.
        vec2 D = normalize(uSun.xy), side = vec2(-D.y,D.x);
        vec2 wp = vec2(dot(p.xy,side), dot(p.xy,D));
        float u = -d.z, tm = uTime * 0.46;
        float ripple = wave(wp * vec2(1.8,4.0) + tm);
        ripple += 0.55 * wave(wp * vec2(9.0,24.0) - tm * 1.6);
        ripple += 0.4 * wave(wp * vec2(32.0,75.0) + tm * 3.0);
        float warp = smoothstep(0.02,0.24,u);
        vec2 mu = uv + vec2(ripple*0.003, ripple*0.034) * (0.01 + warp * 0.74);
        vec3 through = exp(-uSig * sunTau(p));
        vec3 light = vec3(0.04,0.13,0.21) + uAir * 0.13 + 0.17 * uSunE * SUNC * uSun.z * through;
        vec3 g = mix(SEA, LAND, on) * light;
        vec4 rd = texture2D(tGround, uv + ripple * warp * 0.0012);
        g = g * (1.0 - rd.a * 0.58) + rd.rgb * (0.35 + light);
        vec3 dr = vec3(d.xy, -d.z);
        vec4 surf = texture2D(tSurfM,mu);
        vec3 refl = air(over(sky(dr),texture2D(tAllM,mu),texture2D(tNearM,mu)), (1.0-surf.a)*edge(p,dr) + surf.z);
        far = 0.0;
        float mirror = clamp(0.02 + 0.98 * pow(1.0 + d.z, uFp) + ripple * warp * 0.19, 0.0, 1.0);
        col = mix(g, refl, mirror) * mix(vec3(0.56,0.76,0.92),vec3(0.78,0.89,0.96),warp);
        float slope = ripple * 0.72;
        float glint = exp(-126.0 * pow(abs(dot(d.xy,side)),2.0) - 1450.0 * pow(abs(0.5-u-slope),2.0));
        col += SUNC * through * glint * 52.0 * (1.0 - smoothstep(0.33,0.49,u));
      }
      vec4 near = texture2D(tNear, uv), s = texture2D(tSurf, uv);
      col = over(col, texture2D(tAll, uv), near);
      if (s.a > 0.02) {   // the wet under side: it mirrors the water and the far light, more the flatter it is seen
        vec2 n2 = s.xy / s.a; vec3 N = vec3(n2, -sqrt(max(1.0 - dot(n2, n2), 0.0))), R = reflect(d, N);
        float F = min(0.03 + 0.97 * pow(1.0 - clamp(dot(N, -d), 0.0,1.0), 5.0), 0.5);
        float grazing = exp(-abs(R.z) * 11.0);
        vec3 env = mix(uAir, vec3(0.72,0.42,0.18), grazing);
        float caustic = pow(max(dot(normalize(R.xy),normalize(uSun.xy)),0.0),24.0);
        env += SUNC * (0.61 * caustic * grazing + 0.075);
        col = mix(col,env,F * s.a * uSheen * (1.0 - exp(-1.5 * near.a)));
        far = mix(far, s.z / s.a, s.a);
      }
      col = air(col, far) * uExpo * (1.0 - uVig * pow(dot(vp, vp) * 0.5, 1.5));
      float l = dot(col, vec3(0.3, 0.55, 0.15)); col = mix(col, vec3(l), 0.9 * smoothstep(1.5, 12.0, l));   // what is far too bright loses its colour
      col = clamp(col * (2.51 * col + 0.03) / (col * (2.43 * col + 0.59) + 0.14), 0.0, 1.0);                // one film curve
      col = pow(col, vec3(1.0 / 2.2)) + (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0;
      gl_FragColor = vec4(col, 1.0);
    }` }));
comp.frustumCulled = false; const compScene = new THREE.Scene(); compScene.add(comp); const still = new THREE.Camera();

// ---- drawn last: the plumb lines and their reflections; the pencil ----
const places = body.foods.slice(1);
const pins = places.map(v => ({ x:X[v], y:Y[v], height:z=>z[v] }));
// The two Apopka works share a plate, so their plumb lines coincide.
for (const {x,y} of land.works) {
  const point = new THREE.Vector3(x,y,0), weight = new THREE.Vector3();
  const node = v => new THREE.Vector3(X[v],Y[v],0);
  for (let i=0; i<F.length; i+=6) {
    const a=F[i], b=F[i+1], c=F[i+2];
    THREE.Triangle.getBarycoord(point,node(a),node(b),node(c),weight);
    if (Math.min(weight.x,weight.y,weight.z) < 0) continue;
    pins.push({x,y,height:z=>weight.x*z[a]+weight.y*z[b]+weight.z*z[c]});
    break;
  }
}
console.assert(pins.length===places.length+land.works.length, 'Every work must meet the hung sheet');
const plumbPos = new Float32Array(pins.length * 12), plumbGeo = new THREE.BufferGeometry();
plumbGeo.setAttribute('position',new THREE.BufferAttribute(plumbPos,3));
plumbGeo.setAttribute('aA',new THREE.Float32BufferAttribute(Array.from({length:pins.length*4},(_,i)=>i%4<2 ? 1 : 0.35),1));
plumbGeo.setAttribute('work',new THREE.Float32BufferAttribute(Array.from({length:pins.length*4},(_,i)=>i>=places.length*4 ? 1 : 0),1));
const plumb = new THREE.LineSegments(plumbGeo, new THREE.ShaderMaterial({ transparent:true, depthTest:false, depthWrite:false, uniforms:{ uHaze:U.uHaze, tSurf:{value:rtSurf.texture}, uRes:U.uRes },
  vertexShader:`attribute float aA,work; uniform float uHaze; varying float vA,vWork; varying vec3 pos; void main() {
    pos=position; vWork=work; vA = aA * exp(-distance(cameraPosition, position) / (uHaze * 0.23));
    gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0);
  }`,
  fragmentShader:`varying float vA,vWork; varying vec3 pos; uniform sampler2D tSurf; uniform vec2 uRes; void main() {
    vec4 wall=texture2D(tSurf,gl_FragCoord.xy/uRes);
    if (wall.a > 0.5 && wall.z + 0.4 < distance(cameraPosition,pos)) discard;
    gl_FragColor = mix(vec4(0.12,0.082,0.045,vA*0.51),vec4(0.018,0.22,0.61,vA*1.3),vWork);
  }` }));
plumb.frustumCulled = false;
const top = new THREE.Scene(); top.add(plumb);
function plumbs(z) {
  pins.forEach(({x,y,height},k)=>{
    const h=height(z);
    plumbPos.set([x,y,0,x,y,h,x,y,0,x,y,-h],12*k);
  });
  plumbGeo.attributes.position.needsUpdate = true;
}
const flakes = new THREE.InstancedMesh(new THREE.SphereGeometry(1,40,12), new THREE.ShaderMaterial({
  uniforms:{uSun:U.uSun}, vertexShader:`varying vec3 n;
    void main(){ n=normal; gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.0); }`,
  fragmentShader:`uniform vec3 uSun; varying vec3 n;
    void main(){
      float light=0.47*n.z+0.48*dot(n,uSun);
      vec3 c=mix(vec3(0.27,0.17,0.107),vec3(0.96,0.84,0.55),smoothstep(-0.24,0.93,light));
      c += 0.18*pow(max(dot(n,uSun),0.0),12.0);
      c *= 0.91 + 0.045*sin(dot(n.xy,vec2(57.,14.)) + sin(n.y*14.0)*2.0);
      gl_FragColor=vec4(mix(c,vec3(0.33,0.25,0.18),1.0-smoothstep(-0.8,0.0,n.z)),1.0);
    }`
}),places.length);
const shade = new THREE.InstancedMesh(new THREE.PlaneGeometry(3,3), new THREE.ShaderMaterial({
  transparent:true, depthWrite:false, uniforms:{uSun:U.uSun},
  vertexShader:`varying vec2 p; void main(){
    p=position.xy; gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.0);
  }`,
  fragmentShader:`varying vec2 p; uniform vec3 uSun;
    void main() {
      float d = length(p);
      float shadow = 1.0-smoothstep(0.91,1.27,length(p+0.11*uSun.xy));
      float lip = exp(-pow(abs(d-1.02)*52.0,2.0)) * max(dot(p,uSun.xy),0.0);
      gl_FragColor=vec4(mix(vec3(0.14,0.11,0.08),vec3(1.0,0.93,0.73),lip),0.65*shadow+0.5*lip);
    }`
}),places.length);
places.forEach((v,k)=>{
  const r=1+0.35*body.mass[k+1]/body.mass[0];
  flakes.setMatrixAt(k,new THREE.Matrix4().makeScale(r,r,0.06).setPosition(X[v],Y[v],0));
  shade.setMatrixAt(k,new THREE.Matrix4().makeScale(r,r,1).setPosition(X[v],Y[v],0));
});
top.add(shade,flakes);

// ---- the hand ----
const say = document.getElementById('say'), key = document.getElementById('key');
function speak(s) { say.textContent = s; say.style.opacity = s ? 1 : 0; }
const R = body.rule, WITHIN = R.stroke_within_km;
const MX = Float32Array.from(body.A, (a, e) => (X[a] + X[body.B[e]]) / 2), MY = Float32Array.from(body.A, (a, e) => (Y[a] + Y[body.B[e]]) / 2);
const worker = new Worker('rule.js', { type: 'module' });
let drag, strokes = 0, clock, busy = true, hint;
const lines = [];
worker.postMessage({ body: { X, Y, A: body.A, B: body.B, foods: body.foods, mass: body.mass, zs: body.zs, rule: R }, check: { rT: S10.rT, HT: S10.HT } });
worker.onmessage = ({ data: m }) => {
  if (m.check && !m.check.ok) console.error(`Step 10 differs from the checked data by ${m.check.dh.toFixed(2)} km`);
  busy = false;
  step = m.step; flow = m.flow; flowT = m.flowT;
  from.r.set(shown.r); from.rT.set(shown.rT); from.z.set(shown.z);
  for (let e = 0; e < nE; e++) { to.r[e] = m.r[e] / 100; to.rT[e] = m.rT[e] / 100; }
  for (let v = 0; v < nV; v++) to.z[v] = hung(m.H[v]);
  t0 = performance.now(); moving = true;
};
function resume(wait) {
  clearTimeout(clock);
  if (step < SOFT_END) clock = setTimeout(() => {
    if (busy || drag?.done || key.matches(':popover-open')) return resume(100);
    busy = true;
    worker.postMessage({ tick: true });
    resume(1250);
  }, wait);
}
function idle() { if (!strokes && step === 10) resume(15000); }
idle();
addEventListener('keydown',idle);
key.addEventListener('toggle',idle);
setTimeout(() => { if (!strokes) speak('It is still soft. Draw on it.'); }, 6000);

// Raycast the same triangles as the shader, subdividing only where the logarithmic drop curves.
const hitMesh = new THREE.BufferGeometry(), verts = [], samples = [];
for (let i = 0; i < F.length; i += 6) {
  const a = F[i], b = F[i+1], c = F[i+2];
  const fine = Math.min(logNode[a],logNode[b],logNode[c]) < Math.log1p(18*18/3.6);
  for (const j of fine ? idx : [0, SUB, bary.length/3 - 1]) {
    const [r,u,v] = bary.slice(3*j,3*j+3);
    const x = X[a]*r + X[b]*u + X[c]*v, y = Y[a]*r + Y[b]*u + Y[c]*v;
    const w = 1 - THREE.MathUtils.smoothstep(Math.hypot(x-X[low],y-Y[low]),4,13);
    verts.push(x,y,0);
    samples.push({ a,b,c,r,u,v, extra: w * (logR(x,y) - r*logNode[a] - u*logNode[b] - v*logNode[c]) });
  }
}
hitMesh.setAttribute('position', new THREE.Float32BufferAttribute(verts,3));
const hitSurface = new THREE.Mesh(hitMesh, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }));
const cast = new THREE.Raycaster(), mouse = new THREE.Vector2();
function height(i) {
  const {a,b,c,r,u,v,extra} = samples[i], z = shown.z;
  return r*z[a] + u*z[b] + v*z[c] + extra*U.uDrop.value;
}
function pick(ev) {
  cast.setFromCamera(mouse.set(ev.clientX / innerWidth * 2 - 1, 1 - ev.clientY / innerHeight * 2),cam);
  const d = cast.ray.direction;
  if (!drag?.water) {
    if (!drag) {
      const p = hitMesh.attributes.position;
      for (let i=0; i<p.count; i++) p.setZ(i,height(i));
      hitMesh.computeBoundingSphere();
    }
    const h = cast.intersectObject(hitSurface)[0];
    if (h) return { x:h.point.x, y:h.point.y, i:h.faceIndex*3, w:h.barycoord };
  }
  if (d.z < -0.001) return { water:true, x:eye.x - d.x*eye.z/d.z, y:eye.y - d.y*eye.z/d.z };
}
const dseg = (px, py, ax, ay, bx, by) => { const vx = bx - ax, vy = by - ay, t = Math.max(0, Math.min(1, ((px - ax) * vx + (py - ay) * vy) / (vx * vx + vy * vy || 1))); return Math.hypot(px - ax - t * vx, py - ay - t * vy); };
function draw(h) {
  if (!h || h.water) { drag.last = null; return; }
  const prev = drag.last;
  const linked = prev && Math.hypot(prev.x-h.x,prev.y-h.y) <= 15;
  const a = linked ? prev : h;
  if (linked) drag.pts.push(a,h);
  for (let e = 0; e < nE; e++) if (!drag.done.has(e) && dseg(MX[e],MY[e],a.x,a.y,h.x,h.y) < WITHIN) {
    drag.done.add(e);
    shown.r[e] = Math.min(R.stroke_top, R.stroke_times * shown.r[e] ** 4 + 0.02) ** 0.25;
  }
  drag.last = h;
  dirty = true;
}
canvas.addEventListener('pointerdown', ev => {
  if (drag || ev.button !== 0) return;
  idle();
  const h = pick(ev); if (!h) return;
  canvas.setPointerCapture(ev.pointerId);
  if (h.water) { drag = { id:ev.pointerId, water:h }; return; }
  const line = new THREE.LineSegments(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0x347cff, transparent:true, depthTest:false }));
  line.frustumCulled = false; top.add(line);
  drag = { id:ev.pointerId, done:new Set(), pts:[], line };
  lines.push(drag); strokes++;
  clearTimeout(clock); clearTimeout(hint); speak(''); draw(h);
});
canvas.addEventListener('pointermove', ev => {
  idle();
  if (ev.pointerId !== drag?.id) return;
  const h = pick(ev);
  if (!drag.water) { draw(h); return; }
  if (h) {
    const x = eye.x + drag.water.x - h.x, y = eye.y + drag.water.y - h.y;
    if (Math.hypot(x-X[low],y-Y[low]) > 6 && Math.abs(x)<103 && Math.abs(y)<111) {
      eye.set(x,y,eye.z); aim();
    }
  }
});
function up(ev) {
  if (drag?.id !== ev.pointerId) return;
  if (drag.done) {
    drag.ended = performance.now();
    busy = true; worker.postMessage({ tubes:Array.from(drag.done) });
    resume(1250);
    hint = setTimeout(() => speak('It is still soft. Draw again.'),2000);
  }
  drag = null;
}
canvas.addEventListener('pointerup', up);
canvas.addEventListener('pointercancel', up);
canvas.addEventListener('lostpointercapture', up);

// ---- the frame ----
function size() { const w = innerWidth, h = innerHeight, pr = Math.min(devicePixelRatio, 1.5); renderer.setPixelRatio(pr); renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
  U.uRes.value.set(w * pr, h * pr); for (const r of [rtAll, rtAllM, rtNear, rtNearM, rtSurf, rtSurfM, rtGround]) r.setSize(Math.round(w * pr), Math.round(h * pr)); }
addEventListener('resize', size); size();
const into = (target, material, scene, camera) => { if (material) bodyMesh.material = material; renderer.setRenderTarget(target); renderer.setClearColor(0x000000, 0); renderer.clear(); renderer.render(scene, camera); };
function frame(now) {
  const s = THREE.MathUtils.clamp((now - t0) / 1200,0,1), k = s * s * (3 - 2 * s);
  if (moving || dirty) {
    if (moving && !drag?.done) {
      moving = s < 1;
      for (let e = 0; e < nE; e++) {
        shown.r[e] = from.r[e] + (to.r[e] - from.r[e]) * k;
        shown.rT[e] = from.rT[e] + (to.rT[e] - from.rT[e]) * k;
      }
      for (let v = 0; v < nV; v++) shown.z[v] = from.z[v] + (to.z[v] - from.z[v]) * k;
    }
    const lvl = derive(shown.r, flow, tLvl.image.data, tEdge.image.data); derive(shown.rT, flowT, tLvlT.image.data, tEdgeT.image.data); hang(shown.z); plumbs(shown.z);
    for (const t of [tNodeA, tNodeB, tLvl, tLvlT, tEdge, tEdgeT]) t.needsUpdate = true;
    let m = 0; for (let v = 0; v < nV; v++) if (shown.z[v] > m) m = shown.z[v]; U.uTop.value = m + 1.5; dirty = false;
    const km = TS * (0.10 + lvl) / sun.z; U.uAir.value.set(Math.exp(-SIG.x * km), Math.exp(-SIG.y * km), Math.exp(-SIG.z * km)).multiplyScalar(0.25 * U.uSunE.value).addScalar(0.02);   // the hall's air: sunlight after one crossing of the sheet
  }
  for (let i = lines.length - 1; i >= 0; i--) { const l = lines[i], age = l.ended ? (now - l.ended) / 10000 : 0;   // the pencil line stays on the surface and fades in ten seconds
    if (age >= 1) { top.remove(l.line); l.line.geometry.dispose(); l.line.material.dispose(); lines.splice(i, 1); continue; }
    const g = l.line.geometry;
    if (!g.attributes.position || g.attributes.position.count < l.pts.length) {
      g.dispose();
      g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(Math.max(48,l.pts.length*6)),3));
    }
    g.setDrawRange(0,l.pts.length);
    l.pts.forEach(({x,y,i,w},j) => g.attributes.position.setXYZ(j,x,y,w.x*height(i)+w.y*height(i+1)+w.z*height(i+2)));
    g.attributes.position.needsUpdate = true; l.line.material.opacity = 1 - age;
  }
  aim(); U.uTime.value = now / 1000;
  comp.material.uniforms.uInvVP.value.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse).invert();
  U.tLvl.value = tLvl; U.tEdge.value = tEdge; U.uFlip.value = 1; U.uEye.value.copy(eye);
  into(rtPlan, mPlan, bodyScene, still); into(rtAll, mAll, bodyScene, cam); into(rtNear, mNear, bodyScene, cam); into(rtSurf, mSurf, bodyScene, cam);
  if (!drag?.water) { U.tLvl.value = tLvlT; U.tEdge.value = tEdgeT; }
  U.uFlip.value = -1; U.uEye.value.set(eye.x, eye.y, -eye.z);   // the twin, seen as the water holds it: hung at the body's heights
  into(rtAllM, mAll, bodyScene, cam); into(rtNearM, mNear, bodyScene, cam); into(rtSurfM, mSurf, bodyScene, cam);
  U.uEye.value.copy(eye); into(rtGround, null, groundScene, cam);
  renderer.setRenderTarget(null); renderer.clear(); renderer.render(compScene, still); renderer.render(top, cam);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
