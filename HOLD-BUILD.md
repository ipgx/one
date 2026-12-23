# Hold: no building yet

The owner said on 2026-12-20: "I need you to update me when you start to find something good. do not begin to build before my approval".

- Only the concept stage (`direct`) may run. It ends with each option's `CONCEPT.md`, `PRINCIPLES.md` and `BUILD-PLAN.md`, reviewed.
- Show the owner the reference board and each option's final concept, and wait for their approval in chat.
- After approval of an option: for A and B pass `ownerApproved: true` to `tools/option-gated.workflow.js`; for C write `option-c-gpt/OWNER-APPROVED-BUILD.txt`. Both pipelines refuse the build stages without it.

## Paused, 21 December 2026, 17:08

The owner said: "stop all the work now". Every agent was stopped. Nothing restarts until the owner says so. To go on from where each stopped (finished steps are skipped):

- Option A, preview (three looks made, the reviewer has chosen, the builder had just begun): `OPTION=A bash run-gpt.sh preview`
- Option A, the answer to the red team and the review (had begun; the three documents are unchanged): `OPTION=A bash run-gpt.sh direct`
- Option D, research (notes 02, 03, 05 and 06 on disk; 01 and 04 part-way): resume workflow run `wf_5c813ddc-886`
- Fresh look at the previews of B and C (part-way, no report yet): resume workflow run `wf_625424bf-946`
