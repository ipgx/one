# Hold: no building yet

The owner said on 2026-12-20: "I need you to update me when you start to find something good. do not begin to build before my approval".

- Only the concept stage (`direct`) may run. It ends with each option's `CONCEPT.md`, `PRINCIPLES.md` and `BUILD-PLAN.md`, reviewed.
- Show the owner the reference board and each option's final concept, and wait for their approval in chat.
- After approval of an option: for A and B pass `ownerApproved: true` to `tools/option-gated.workflow.js`; for C write `option-c-gpt/OWNER-APPROVED-BUILD.txt`. Both pipelines refuse the build stages without it.
