# Human-program companion (v1.0 stub)

The engineering slice (everything outside this folder) is what an AI installs and enforces. **This
folder is the compliance work no tool can finish** — it is owned by **people** (founder, CISO,
counsel, a broker, an external assessor), not by the agent. It is bundled with Keystone so the
work is *named and sequenced*, and so an AI never mistakes an engineering gate for a human
attestation it cannot make.

**This is a v1.0 stub:** structure, templates, and the *sequencing/timing* lessons — deliberately
not fully fleshed out, because the content is organization- and counsel-specific and an
over-complete AI-written version would overclaim or be legally wrong. A human fills it in per
project; later versions deepen it.

Mostly relevant at **Tier 2**.

## What's here
- [`nist-800-53-program.md`](nist-800-53-program.md) — the "sign / fix / decide, not create"
  model for a control framework, and how the engineering slice plugs into it.
- [`counsel-insurance-dpa-playbook.md`](counsel-insurance-dpa-playbook.md) — the external
  long-leads: counsel, cyber insurance, DPAs/sub-processors — who to engage, when, what to ask.
- [`scope-decision-template.md`](scope-decision-template.md) — how to decide (and record) what
  regulated data you will *not* ingest, to stay out of the heaviest regimes.

## The one timing lesson worth repeating
The **external pen test / formal attestation is point-in-time** — it snapshots one build. Fire it
against the **near-final surface**, late, not early; a pen test run before the features and
sensitive flows are built goes stale. Counsel and insurance, by contrast, are *not* point-in-time
the same way (counsel reviews documents; insurance uses current posture and renews) — so start
those early and in parallel, and time the pen test to the end.

## Where this lives for your company
Keep the engineering slice in the repo (git) and this human program where the humans work — a
Notion/Docs space or a private repo — **bridged** to the engineering slice, so a coding session
sees the pointer and a person owns the road. Don't duplicate the control register into every
project; keep one and pin it.
