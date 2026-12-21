export const meta = {
  name: 'portfolio-option-gated',
  description: 'One stage of one portfolio option, with a reviewer after every job who can fire the agent and have them replaced',
  phases: [
    { title: 'Concept', detail: 'concept gate, director, red team, final decision, direction gate' },
    { title: 'Preview', detail: 'a quick mockup and walk-through for the owner to judge; not the build' },
    { title: 'Core', detail: 'build the first two minutes; the opening gate keeps or fires the builder' },
    { title: 'Works', detail: 'the whole portfolio in the world; critics, gate, fix or rework; finish' },
  ],
}

// args: { letter, dir, model, stage: 'direct' | 'preview' | 'core' | 'works',
//         from?: 'red-team' | 'direction-gate'   (concept stage only: the work before this point is already on disk),
//         missing?: ['mathematician', ...]        (concept writers whose concept was never written),
//         fresh?: true                            (a new option: start with the six researchers and all three concept writers) }
// Leave model out to use the session's own model.
const { letter, dir, model, stage, from, fresh = false, missing = fresh ? ['mathematician', 'architect', 'dramatist'] : [] } = args
const root = 'C:\\Users\\paragg\\Documents\\Projects_2026\\Archive\\100X\\Portfolio-Website-Biomorphic\\round-2'
const MAX = 3   // hires per job
const PHASE = { direct: 'Concept', preview: 'Preview', core: 'Core', works: 'Works' }[stage]
if (!PHASE) throw new Error(`unknown stage "${stage}"`)
// The owner said on 2026-12-20: "do not begin to build before my approval". Pass ownerApproved: true only after they approve this option's concept in chat.
if (stage !== 'direct' && stage !== 'preview' && args.ownerApproved !== true) throw new Error('Not building: the owner has not approved this concept yet')

const ask = (role, file, heading, extra) => `You are the ${role} for Option ${letter} of a portfolio redesign (round 2).
Your option folder: ${dir}
Read, in this order: ${root}\\BRIEF.md, ${dir}\\OPTION.md, then ${root}\\prompts\\${file} and do the part headed "${heading}".
${extra}`

// One job = one agent at max effort. The role files on disk hold the instructions. A job that dies is tried once more.
const run = async (label, role, file, heading, extra = '') => {
  const prompt = `${ask(role, file, heading, extra)}
An earlier agent may have left partial work for this job on disk (a run was interrupted). Check first and build on what is sound.
The owner can write to your team directly: if OWNER-MESSAGES.md exists in your option folder, read it before you start and once more before you finish. Do what applies to your job, and answer each note you act on with two or three plain lines appended to OWNER-REPLIES.md (say which note, and sign with your role).
When you finish, return a summary of at most six lines: what you produced (file paths) and the single most important thing in it.`
  const opts = { label: `${letter} ${label}`, phase: PHASE, ...(model && { model }), effort: 'max' }
  const first = await agent(prompt, opts)
  if (first) return first
  log(`${letter} ${label}: first attempt died, trying once more`)
  return agent(`${prompt}\nA first attempt at this role died part-way. Check what is already on disk and continue from there.`, { ...opts, label: `${letter} ${label} (retry)` })
}

const VERDICTS = {
  type: 'object',
  properties: {
    verdicts: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          name: { type: 'string', description: 'the name the prompt gives for this piece of work, or "work" when there is only one' },
          verdict: { type: 'string', enum: ['KEEP', 'FIRE'] },
          why: { type: 'string', description: 'one or two sentences' },
        },
        required: ['name', 'verdict', 'why'],
      },
    },
  },
  required: ['verdicts'],
}

// The gate: a reviewer who stands in for the owner (prompts/gate.md). Returns { file, verdicts, fired: [names] }.
const gate = async (name, n, heading, extra, rules = 'gate.md') => {
  const file = `reviews/${name}-${n}.md`
  const prompt = `${ask('gate reviewer (you can fire agents and have them replaced)', rules, heading, `${extra}\nThis is review number ${n} at this gate. Write your review to ${file}`)}
Then return the same verdicts you wrote in the file.`
  const opts = { label: `${letter} GATE ${name} ${n}`, phase: PHASE, ...(model && { model }), effort: 'max', schema: VERDICTS }
  const v = (await agent(prompt, opts)) || (await agent(prompt, { ...opts, label: `${letter} GATE ${name} ${n} (retry)` }))
  if (!v) { log(`${letter} gate ${name} ${n}: the reviewer died twice, treated as KEEP`); return { file, verdicts: [], fired: [] } }
  for (const x of v.verdicts) log(`${letter} gate ${name} ${n}: ${x.verdict} ${x.name}: ${x.why}`)
  return { file, verdicts: v.verdicts, fired: v.verdicts.filter(x => x.verdict === 'FIRE').map(x => x.name.toLowerCase()) }
}

// The paragraph every replacement gets.
const replaced = (g, what, hire) => `You are a replacement (hire ${hire} of ${MAX} for this job). The agent who had this job before you was fired by the owner's reviewer. Read the review first: ${g.file}. You are not them. Do not repair their work: make your own, and take the direction the review says they did not dare. Before you start, move ${what} into Delte_This/fired/ (never delete). Reuse only what the review says is worth keeping.`

const out = { letter, stage, gates: [] }
phase(PHASE)

if (stage === 'direct') {
  if (fresh) {
    // Six researchers side by side, then the research gate. A fired researcher is replaced once.
    const STRANDS = [
      ['web', 'Strand 1: the awarded web and how it is built', '01-web-and-3d-craft'], ['taste', 'Strand 2: design taste on GitHub', '02-github-design-taste'],
      ['art', 'Strand 3: art and architecture', '03-art-and-architecture'], ['science', 'Strand 4: the science and mathematics of the seed', '04-science-and-math'],
      ['place', 'Strand 5: the place and the material', '05-place-and-material'], ['awe', 'Strand 6: awe, presence, revelation and voice', '06-awe-presence-voice'],
    ]
    const strand = ([key, heading, file], i, tag = '', note = '') => run(`research ${key}${tag}`, `researcher (strand ${i + 1})`, 'research.md', heading, `Write research/${file}.md. ${note}`)
    await parallel(STRANDS.map((s, i) => () => strand(s, i)))
    const g = await gate('research', 1, 'Research gate', `Use these names in your verdict lines: ${STRANDS.map(s => s[0]).join(', ')}.`)
    out.gates.push(g)
    await parallel(STRANDS.map((s, i) => [s, i]).filter(([s]) => g.fired.some(f => f.includes(s[0]))).map(([s, i]) => () => strand(s, i, ' (hire 2)', replaced(g, `research/${s[2]}.md`, 2))))
  }
  if (!from) {
    await parallel(missing.map(v => () => run(`concept ${v}`, `concept writer (the ${v})`, 'concept.md', 'Concept', `Your vantage: the ${v}. Write concepts/concept-${v}.md.`)))
    // Concept gate. A fired concept writer is replaced by a writer with a different vantage; replacements are reviewed once more.
    const SPARES = [
      ['heretic', 'starts by refusing whatever the fired concept took for granted'],
      ['naturalist', 'starts from the living place itself: water, sand, heat, storm, animal, night'],
      ['composer', 'starts from rhythm, sound and silence, and lets the picture follow the score'],
      ['stranger', 'starts from a person who has never seen a map, a chart or a website'],
      ['cartographer', 'starts from the oldest ways people drew journeys, long before north was up'],
      ['engineer', 'starts from the one machine in this that nobody has built for a browser yet'],
    ]
    let review = ['mathematician', 'architect', 'dramatist'], spare = 0
    for (let n = 1; n <= 2 && review.length; n++) {
      const g = await gate('concepts', n, 'Concept gate', `The concepts under review: ${review.map(v => `concepts/concept-${v}.md`).join(', ')}. Use these names in your verdict lines: ${review.join(', ')}.`)
      out.gates.push(g)
      const hires = review.filter(v => g.fired.some(f => f.includes(v))).map(old => ({ old, nv: SPARES[spare][0], how: SPARES[spare++][1] }))
      await parallel(hires.map(h => () => run(`concept ${h.nv} (replaces the ${h.old})`, `concept writer (the ${h.nv})`, 'concept.md', 'Concept',
        `Your vantage is not one of the three in the role file. You are the ${h.nv}: a writer who ${h.how}. Write concepts/concept-${h.nv}.md. ${replaced(g, `concepts/concept-${h.old}.md`, n + 1)}`)))
      review = hires.map(h => h.nv)
    }
  }
  // Direction: director, red team, final decision, then the gate. A fired director is replaced and the three jobs run again.
  let g = null
  for (let hire = 1; hire <= MAX; hire++) {
    const tag = hire === 1 ? '' : ` (hire ${hire})`
    const note = hire === 1 ? '' : `${replaced(g, 'CONCEPT.md, PRINCIPLES.md, BUILD-PLAN.md and concepts/red-team.md', hire)} You may choose a different concept, or found a new one yourself if nothing in concepts/ is strong enough.`
    if (hire > 1 || !from) await run(`director${tag}`, 'creative director', 'director.md', 'Director', note)
    if (hire > 1 || from !== 'direction-gate') {
      await run(`red team${tag}`, 'red team', 'director.md', 'Red team')
      await run(`director final${tag}`, 'creative director (final decision)', 'director.md', 'Director, final decision')
    }
    g = await gate('direction', hire, 'Direction gate', `The director under review is hire ${hire} of ${MAX}.`)
    out.gates.push(g)
    if (!g.fired.length) break
  }
  out.kept = !g.fired.length
}

if (stage === 'preview') {
  // The preview as a swarm (the owner: "I want to see the preview first and make sure you do this thoroughly"). Not the build: everything stays in preview/.
  await run('preview data', 'preview data keeper', 'preview.md', 'Preview data')
  const LOOKS = [['1', 'Lead with mass and material: weight, surface, the near edge passing the far one.'],
                 ['2', 'Lead with light: one source, deep shadow, and what the light picks out.'],
                 ['3', 'Lead with scale: one small thing against something vast, and the camera that crosses between them.']]
  await parallel(LOOKS.map(([n, lead]) => () => run(`preview look ${n}`, `preview sketcher (look ${n})`, 'preview.md', 'Preview look', `Your number is ${n}. ${lead}`)))
  await run('GATE preview: choosing between three looks', 'gate reviewer (you choose between three looks)', 'preview.md', 'Preview look gate')
  let g = null
  for (let hire = 1; hire <= 2; hire++) {
    const tag = hire === 1 ? '' : ' (hire 2)'
    await run(`preview build${tag}`, 'preview builder', 'preview.md', 'Preview build', hire === 1 ? '' : replaced(g, 'preview/index.html and the mockup frames', hire))
    await parallel([['juror', 'Preview juror'], ['tester', 'Preview tester']].map(([k, h]) => () => run(`preview ${k}${tag}`, `preview ${k}`, 'preview.md', h)))
    g = await gate('preview', hire, 'Preview gate', `The preview builder under review is hire ${hire} of 2.${hire === 2 ? ' This is the second and last builder: they cannot be fired.' : ''}`, 'preview.md')
    out.gates.push(g)
    if (!g.fired.length) break
  }
  out.preview = await run('preview fix', 'preview builder (fixes)', 'preview.md', 'Preview fix')
}

if (stage === 'core') {
  // Core build and the opening gate. A fired builder is replaced and the core is built again.
  let g = null
  for (let hire = 1; hire <= MAX; hire++) {
    const note = hire === 1
      ? `The owner's reviewer has passed the concept. Read the newest reviews/direction-*.md: its required fixes are binding where they differ from the documents. If ${root}\\references\\BOARD.md exists, read it and view its pictures: that is the level to reach, without copying any of it.`
      : `${replaced(g, 'the fired build of the core (index.html and the code, styles and tests written for it)', hire)} Keep BUILD-LOG.md and mark in it where your work starts. The newest reviews/direction-*.md and ${root}\\references\\BOARD.md still apply.`
    await run(`build core${hire === 1 ? '' : ` (hire ${hire})`}`, 'builder (the core)', 'build.md', 'Build the core', note)
    g = await gate('opening', hire, 'Opening gate', `The builder under review is hire ${hire} of ${MAX}. Write the opening review to critique/00-opening.md.${hire === 1 ? '' : ' Move the earlier critique/00-opening.md into Delte_This/fired/ first.'}`)
    out.gates.push(g)
    if (!g.fired.length) break
  }
  out.kept = !g.fired.length
}

if (stage === 'works') {
  // The whole portfolio, then up to three rounds of critics. After each round the gate keeps the builder (fix) or fires them (a replacement reworks).
  await run('build works', 'builder (the works)', 'build.md', 'Build the works', 'Read the newest reviews/opening-*.md as well: its required fixes are binding.')
  const critics = round => parallel([['juror', 'Juror'], ['scientist', 'Scientist'], ['tester', 'Tester']].map(([key, heading]) => () =>
    run(`${key} round ${round}`, `${key} (round ${round})`, 'critics.md', heading, `This is critique round ${round}. Write critique/${round}-${key}.md.`)))
  let g = null, last = 1
  for (let round = 1; round <= 3; round++) {
    last = round
    await critics(round)
    g = await gate('works', round, 'Works gate', `This is critique round ${round} of at most 3.${round === 3 ? ' This is the last round: the builder cannot be fired now.' : ''}`)
    out.gates.push(g)
    if (round === 3) break
    const reports = `The reports for this round are critique/${round}-juror.md, critique/${round}-scientist.md, critique/${round}-tester.md and ${g.file}: where the role file says round 1, read round ${round}. Write your answers to critique/response-${round}.md.`
    if (g.fired.length) await run(`rework ${round} (replacement)`, 'builder (replacement)', 'build.md', 'Fix', `You are a replacement. The builder before you was fired by the owner's reviewer: read ${g.file} first. Do not patch. Rework what the review condemns from the ground up, which may include the opening, and move what you replace into Delte_This/fired/ (never delete). ${reports}`)
    else if (round >= 2) break
    else await run(`fix ${round}`, 'builder (fixes)', 'build.md', 'Fix', reports)
  }
  out.finish = await run('finish', 'builder (finish)', 'build.md', 'Finish', `The latest reports are round ${last}: critique/${last}-juror.md, critique/${last}-scientist.md, critique/${last}-tester.md and reviews/works-${last}.md. Where the role file says round 2, read those.`)
  out.kept = !g.fired.length
}

return out
