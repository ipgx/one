#!/usr/bin/env bash
# Round-2 pipeline on GPT 6.3 Astra through the Codex CLI, ultra effort: every role of Option C, and what Option A's own model left unfinished.
# OPTION=A bash run-gpt.sh preview   Option A's own model (Fable) hit its usage limit part-way; the owner said: "Use GPT 6.3 Astra CLI to get this preview done".
# OPTION=A bash run-gpt.sh direct    the director's final decision and the direction gate, which that model never reached (the owner: "go full throttle"). Earlier steps are marked done.
# One stage per run:  bash run-gpt.sh direct | preview | core | works   (preview: a quick mockup for the owner to judge; it is not the build)
# After every job a gate reviewer (prompts/gate.md) keeps or fires the agent; a fired agent is replaced by a different one, at most 3 hires per job.
# Steps run one at a time (parallel Codex sessions ran the machine out of memory). Safe to re-run: a finished step leaves a marker in _swarm/done/ and is skipped. Progress: _swarm/progress.txt
# Test the control flow without Codex:  DRY=1 DRYDIR=<empty folder> PAUSE=0 bash run-gpt.sh direct
STAGE="${1:?stage: direct | preview | core | works}"
O="${OPTION:-C}"; HANDOVER=""
LEAD1="Lead with mass: stone, water and weight, the near edge passing the far one."
LEAD2="Lead with light: one hard sun, one ray, darkness that still casts a shadow."
LEAD3="Lead with the instrument: brass, a ruled curve, a scale a body can stand inside."
case "$O" in
  C) F=option-c-gpt;;
  A) F=option-a-fable
     LEAD1="Lead with mass and material: weight, surface, the near edge passing the far one."
     LEAD2="Lead with light: one source, deep shadow, and what the light picks out."
     LEAD3="Lead with scale: one small thing against something vast, and the camera that crosses between them."
     [ "$STAGE" = direct ] && HANDOVER="This option was researched and directed by another model, which ran out of usage after the red team reported and before the director answered it. GPT 6.3 Astra finishes this stage at the owner's request. It stays that director's concept: decide every point of concepts/red-team.md, change what must change, keep the idea. Read preview/data/CHECK.md, part 1: two heights in CONCEPT.md do not reproduce, and it shows what a drawn line really does to the sky. If you are the one rewriting the documents: first copy CONCEPT.md, PRINCIPLES.md and BUILD-PLAN.md as they are into Delte_This/before-final-decision/. Other agents are making a preview from these documents at this moment, so prepare the new text in your scratch folder and replace each document in one step, never half-written."
     [ "$STAGE" = preview ] && HANDOVER="This option was researched and directed by another model, which ran out of usage in the middle of the preview. The owner has asked you, GPT 6.3 Astra, to finish the preview. Keep the director's concept: you are making its preview, not a new idea. Three things to know. (1) preview/data/ is finished and checked: use it, and read preview/data/CHECK.md, part 1 first, because it corrects two heights in CONCEPT.md and says what a drawn line really does to the sky. (2) The director had not answered the red team when this began. If CONCEPT.md ends with a list headed 'Decisions after the red team', it has been answered since: follow it. If not, read concepts/red-team.md whole. Where it or CHECK.md shows that something in the first two minutes is false, out of sight or without weight, follow them; everywhere else follow CONCEPT.md. (3) preview/look-1, look-2 and look-3 hold unfinished sketches by the earlier agents, never captured.";;
  *) echo "no such option here: $O"; exit 2;;
esac
D="${DRYDIR:-~/Documents/Projects_2026/Archive/100X/Portfolio-Website-Biomorphic/round-2/$F}"
S="$D/_swarm"; mkdir -p "$S/done" "$D/reviews"; cd "$D" || exit 1
MAX=3
say() { echo "$(date '+%m-%d %H:%M') $*" >> "$S/progress.txt"; }

# room: wait (10 minutes at most) until 4 GB of memory is free; the machine crashed once under the load
room() { local i; for i in $(seq 1 30); do node -e "process.exit(require('os').freemem() < 4 * 2 ** 30 ? 1 : 0)" && return 0; [ "$i" = 1 ] && say "waiting for free memory"; sleep 20; done; }
codex_run() { # codex_run <label> <prompt>
  if [ -n "$DRY" ]; then dry "$1" "$2"; return; fi
  room
  codex --search exec -m gpt-6.3-astra -c model_reasoning_effort="ultra" -c approval_policy="never" -s workspace-write \
    -c sandbox_workspace_write.network_access=true --skip-git-repo-check -C . -o "$S/$1.last.txt" "$2" < /dev/null > "$S/$1.log" 2>&1
}
dry() { # stands in for Codex: every gate fires once, then keeps
  local f; f=$(printf '%s' "$2" | grep -o 'Write your review to [^ ]*\.md' | sed 's/Write your review to //')
  [ -z "$f" ] && return 0
  case "$1" in
    gate-concepts-1) printf 'VERDICT mathematician: KEEP\n**VERDICT architect: FIRE**\n- verdict dramatist: fire\n' > "$f";;
    gate-works-3) echo "VERDICT: KEEP" > "$f";;
    gate-*-1|gate-works-2) echo "VERDICT: FIRE" > "$f";;
    *) local names; names=$(printf '%s' "$2" | grep -o 'verdict lines: [^.]*' | sed 's/verdict lines: //')
       if [ -n "$names" ]; then for x in $names; do echo "VERDICT $x: KEEP"; done > "$f"; else echo "VERDICT: KEEP" > "$f"; fi;;
  esac
}

# step <label> <role> <prompt file> <heading> [extra]: one Codex session, up to 4 tries
step() {
  local label="$1" try note=""
  [ -e "$S/done/$label" ] && return 0
  local p="You are the $2 for Option $O of a portfolio redesign (round 2).
Your option folder is the current working directory: $D
Read, in this order: ../BRIEF.md, OPTION.md, then ../prompts/$3 and do the part headed \"$4\".
$HANDOVER
${5:-}
An earlier agent may have left partial work for this job on disk (a run was interrupted). Check first and build on what is sound.
The owner can write to your team directly: if OWNER-MESSAGES.md exists in your option folder, read it before you start and once more before you finish. Do what applies to your job, and answer each note you act on with two or three plain lines appended to OWNER-REPLIES.md (say which note, and sign with your role).
When you finish, print a summary of at most six lines: what you produced (file paths) and the single most important thing in it."
  for try in 1 2 3 4; do
    say "start  $label (try $try)"
    # shortcut: a retry starts a fresh session and continues from the files on disk; resume the crashed session instead if context loss ever hurts
    [ "$try" -gt 1 ] && note="
An earlier attempt at this role crashed part-way (the machine ran short of memory). Check what is already on disk and continue from there. Keep tool output small."
    if codex_run "$label" "$p$note"; then touch "$S/done/$label"; say "done   $label"; return 0; fi
    say "FAILED $label (try $try): $(grep -a -m1 -i 'memory allocation\|error' "$S/$label.log" | cut -c1-120)"
    sleep "${PAUSE:-120}"
  done
  say "STOPPED: $label did not finish"; exit 1
}

# gate <name> <n> <heading> <extra>: review by the gate. Sets GATEFILE, and FIRED: the names fired, or "yes" for a single verdict, or empty.
gate() {
  GATEFILE="reviews/$1-$2.md"; FIRED=""
  local where=gate.md; [ "$1" = preview ] && where=preview.md
  step "gate-$1-$2" "gate reviewer (you can fire agents and have them replaced)" "$where" "$3" "$4
This is review number $2 at this gate. Write your review to $GATEFILE"
  local v; v=$(sed -e 's/[*#`>]//g' -e 's/^[ -]*//' "$GATEFILE" 2>/dev/null | grep -a -i '^VERDICT' | tr 'a-z' 'A-Z')
  if [ -z "$v" ]; then say "gate   $1-$2 wrote no verdict line: treated as KEEP"; return 0; fi
  FIRED=$(printf '%s\n' "$v" | grep ': *FIRE' | sed -e 's/^VERDICT *//' -e 's/ *:.*//' | tr 'A-Z' 'a-z' | tr '\n' ' ' | sed 's/ *$//')
  printf '%s\n' "$v" | grep -q ': *FIRE' && [ -z "$FIRED" ] && FIRED="yes"
  say "gate   $1-$2: $(printf '%s' "$v" | tr '\n' ';')"
}
# replaced <what to move away> <hire number>: the paragraph every replacement gets
replaced() { echo "You are a replacement (hire $2 of $MAX for this job). The agent who had this job before you was fired by the owner's reviewer. Read the review first: $GATEFILE. You are not them. Do not repair their work: make your own, and take the direction the review says they did not dare. Before you start, move $1 into Delte_This/fired/ (never delete). Reuse only what the review says is worth keeping."; }

critics() { # critics <round>
  step "$1-juror" "juror (round $1)" critics.md "Juror" "This is critique round $1. Write critique/$1-juror.md."
  step "$1-scientist" "scientist (round $1)" critics.md "Scientist" "This is critique round $1. Write critique/$1-scientist.md."
  step "$1-tester" "tester (round $1)" critics.md "Tester" "This is critique round $1. Write critique/$1-tester.md."
}

# The owner said on 2026-12-20: "do not begin to build before my approval". OWNER-APPROVED-BUILD.txt is written only after they approve this option's concept in chat.
if [ "$STAGE" != direct ] && [ "$STAGE" != preview ] && [ ! -e "$D/OWNER-APPROVED-BUILD.txt" ]; then say "REFUSED stage $STAGE: the owner has not approved this concept yet"; exit 3; fi
say "=== stage $STAGE started"

if [ "$STAGE" = direct ]; then
  # Concept gate: a fired concept writer is replaced by a writer with a different vantage; replacements are reviewed once more.
  review="mathematician architect dramatist"
  spares=(heretic naturalist composer stranger cartographer engineer); si=0
  declare -A how=(
    [heretic]="starts by refusing whatever the fired concept took for granted"
    [naturalist]="starts from the living place itself: water, sand, heat, storm, animal, night"
    [composer]="starts from rhythm, sound and silence, and lets the picture follow the score"
    [stranger]="starts from a person who has never seen a map, a chart or a website"
    [cartographer]="starts from the oldest ways people drew journeys, long before north was up"
    [engineer]="starts from the one machine in this that nobody has built for a browser yet")
  for n in 1 2; do
    [ -z "$review" ] && break
    files=""; for v in $review; do files="$files concepts/concept-$v.md"; done
    gate concepts "$n" "Concept gate" "The concepts under review:$files. Use these names in your verdict lines: $review."
    next=""
    for v in $FIRED; do
      case " $review " in *" $v "*) ;; *) continue;; esac
      nv="${spares[$si]}"; si=$((si+1))
      step "concept-$nv" "concept writer (the $nv)" concept.md "Concept" "Your vantage is not one of the three in the role file. You are the $nv: a writer who ${how[$nv]}. Write concepts/concept-$nv.md. $(replaced "concepts/concept-$v.md" $((n+1)))"
      next="$next $nv"
    done
    review="${next# }"
  done

  # Direction: director, red team, final decision, then the gate. A fired director is replaced and the three steps run again.
  for hire in 1 2 3; do
    sfx=""; note=""
    if [ "$hire" -gt 1 ]; then
      sfx=".h$hire"
      note="$(replaced "CONCEPT.md, PRINCIPLES.md, BUILD-PLAN.md and concepts/red-team.md" "$hire") You may choose a different concept, or found a new one yourself if nothing in concepts/ is strong enough."
    fi
    step "director$sfx" "creative director" director.md "Director" "$note"
    step "red-team$sfx" "red team" director.md "Red team"
    step "director-final$sfx" "creative director (final decision)" director.md "Director, final decision"
    gate direction "$hire" "Direction gate" "The director under review is hire $hire of $MAX."
    [ -z "$FIRED" ] && break
  done
fi

# together <labels...>: wait for steps started in the background with "step ... &", then stop the run if one did not finish
together() { wait; need "$@"; }
need() { for l in "$@"; do [ -e "$S/done/$l" ] || { say "STOPPED: $l did not finish"; exit 1; }; done; }

if [ "$STAGE" = preview ]; then
  # The preview as a swarm (the owner: "Swarm this ... I want to see the preview first and make sure you do this thoroughly").
  # Not the build: everything stays in preview/. Three rival looks run side by side; the rest one at a time.
  mkdir -p "$D/preview"
  step pv-data "preview data keeper" preview.md "Preview data"
  step pv-look-1 "preview sketcher (look 1)" preview.md "Preview look" "Your number is 1. $LEAD1" &
  sleep 20
  step pv-look-2 "preview sketcher (look 2)" preview.md "Preview look" "Your number is 2. $LEAD2" &
  sleep 20
  step pv-look-3 "preview sketcher (look 3)" preview.md "Preview look" "Your number is 3. $LEAD3" &
  together pv-look-1 pv-look-2 pv-look-3
  step pv-gate-look "gate reviewer (you choose between three looks)" preview.md "Preview look gate"
  for hire in 1 2; do
    sfx=""; note=""
    if [ "$hire" -gt 1 ]; then sfx=".h$hire"; note="$(replaced "preview/index.html and the mockup frames" "$hire")"; fi
    step "pv-build$sfx" "preview builder" preview.md "Preview build" "$note"
    step "pv-juror$sfx" "preview juror" preview.md "Preview juror" &
    sleep 20
    step "pv-tester$sfx" "preview tester" preview.md "Preview tester" &
    together "pv-juror$sfx" "pv-tester$sfx"
    lastnote=""; [ "$hire" = 2 ] && lastnote=" This is the second and last builder: they cannot be fired."
    gate preview "$hire" "Preview gate" "The preview builder under review is hire $hire of 2.$lastnote"
    [ -z "$FIRED" ] && break
  done
  step pv-fix "preview builder (fixes)" preview.md "Preview fix"
fi

if [ "$STAGE" = core ]; then
  # Core build and the opening gate. A fired builder is replaced and the core is built again.
  for hire in 1 2 3; do
    if [ "$hire" = 1 ]; then
      sfx=""; moved=""
      note="The owner's reviewer has passed the concept. Read the newest reviews/direction-*.md: its required fixes are binding where they differ from the documents. If ../references/BOARD.md exists, read it and view its pictures: that is the level to reach, without copying any of it."
    else
      sfx=".h$hire"; moved=" Move the earlier critique/00-opening.md into Delte_This/fired/ first."
      note="$(replaced "the fired build of the core (index.html and the code, styles and tests written for it)" "$hire") Keep BUILD-LOG.md and mark in it where your work starts. The newest reviews/direction-*.md and ../references/BOARD.md still apply."
    fi
    step "build-core$sfx" "builder (the core)" build.md "Build the core" "$note"
    gate opening "$hire" "Opening gate" "The builder under review is hire $hire of $MAX. Write the opening review to critique/00-opening.md.$moved"
    [ -z "$FIRED" ] && break
  done
fi

if [ "$STAGE" = works ]; then
  # The whole portfolio, then up to three rounds of critics. After each round the gate keeps the builder (fix) or fires them (a replacement reworks).
  step build-works "builder (the works)" build.md "Build the works" "Read the newest reviews/opening-*.md as well: its required fixes are binding."
  last=1
  for round in 1 2 3; do
    last=$round
    critics "$round"
    lastnote=""; [ "$round" = 3 ] && lastnote=" This is the last round: the builder cannot be fired now."
    gate works "$round" "Works gate" "This is critique round $round of at most 3.$lastnote"
    [ "$round" = 3 ] && break
    reports="The reports for this round are critique/$round-juror.md, critique/$round-scientist.md, critique/$round-tester.md and $GATEFILE: where the role file says round 1, read round $round. Write your answers to critique/response-$round.md."
    if [ -n "$FIRED" ]; then
      step "rework-$round" "builder (replacement)" build.md "Fix" "You are a replacement. The builder before you was fired by the owner's reviewer: read $GATEFILE first. Do not patch. Rework what the review condemns from the ground up, which may include the opening, and move what you replace into Delte_This/fired/ (never delete). $reports"
    else
      [ "$round" -ge 2 ] && break
      step "fix-$round" "builder (fixes)" build.md "Fix" "$reports"
    fi
  done
  step finish "builder (finish)" build.md "Finish" "The latest reports are round $last: critique/$last-juror.md, critique/$last-scientist.md, critique/$last-tester.md and reviews/works-$last.md. Where the role file says round 2, read those."
fi

say "=== stage $STAGE DONE"
