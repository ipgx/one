#!/usr/bin/env bash
# The publisher: keeps https://ipgx.github.io/zero in step with the research. Rebuilds the public copy and pushes when it changed.
#   bash swarm-view/publish.sh         one pass
#   bash swarm-view/publish.sh loop    a pass every 5 minutes for 6 hours
# Every pass is logged to swarm-view/publisher.log (time, what the page holds, what was done). New websites are listed at once;
# their pictures are added only after someone has looked at them (swarm-view/public-ok.txt).
R="~/Documents/Projects_2026/Archive/100X/Portfolio-Website-Biomorphic/round-2"
once() {
  cd "$R" || return 1
  local out res
  out=$(python swarm-view/gallery.py --export zero-site 2>&1); local rc=$?; out=$(printf '%s' "$out" | tail -n 1)
  if [ "$rc" = 0 ]; then
    cd zero-site || return 1
    if [ -n "$(git status --porcelain)" ]; then
      git add -A && git commit -q -m "Update the reference board

Co-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>" \
        && git -c credential.helper= -c credential.helper='!gh auth git-credential' push -q origin main 2>/dev/null \
        && res="pushed $(git log --oneline -n 1 | cut -c1-7)" || res="PUSH FAILED"
    else res="nothing new"; fi
  else res="HELD: the page did not build"; fi
  printf '%s\t%s\t%s\n' "$(date +%s)" "${out:0:90}" "$res" >> "$R/swarm-view/publisher.log"
}
if [ "$1" = loop ]; then for i in $(seq 1 72); do once; sleep 300; done; else once; fi
