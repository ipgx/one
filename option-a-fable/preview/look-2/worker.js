// The two bodies, off the main thread. They are one body until the first line is drawn; then the twin goes on without the hand.
// in:  { world, start }   the mesh, the places, the rule's numbers; the tube radii of step 10
//      { tubes }          all the tubes of one stroke
//      { step }           one step of the rule for both
// out: { step, r, rT, H } tube radii of the body and of its twin (fourth root of conductivity), and where the body hangs (km before the ceiling)
import { makeRule, radii } from './rule.js';

let rule, mine, twin, step = 10;
function post() {
  const r = radii(mine.D), rT = twin === mine ? r.slice() : radii(twin.D), H = rule.heights(mine);
  const flow = rule.flow(mine), flowT = twin === mine ? flow.slice() : rule.flow(twin);
  postMessage({ step, r, rT, H, flow, flowT }, [r.buffer, rT.buffer, H.buffer, flow.buffer, flowT.buffer]);
}

onmessage = ({ data: m }) => {
  if (m.world) {
    rule = makeRule(m.world);
    mine = twin = rule.newBody(Float64Array.from(m.start, r => (r / 100) ** 4));
    rule.solve(mine);
    postMessage({ initial: rule.flow(mine) });
    return;
  }
  if (m.tubes) {
    if (twin === mine) { twin = rule.newBody(mine.D); twin.P.forEach((p, k) => p.set(mine.P[k])); }   // the fork: from here the difference is the hand
    rule.touch(mine, m.tubes); rule.solve(mine);
  } else {
    rule.grow(mine); rule.solve(mine);
    if (twin !== mine) { rule.grow(twin); rule.solve(twin); }
    step++;
  }
  post();
};
