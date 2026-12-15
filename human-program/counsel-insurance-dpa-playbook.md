# Counsel · insurance · DPAs — the external long-leads

**Human-owned.** These can't be coded and they take weeks — so **start them early, in
parallel** with the build, and don't let them become the surprise that delays launch.

## Legal counsel
- **When:** early for scope/structure; again near launch for the final terms/privacy/beta agreement.
- **Ask for:** review of Terms of Use, Privacy Policy, any beta/user agreement, data-handling
  language, and the breach/notification obligations for your data types + jurisdictions.
- **Rule:** counsel owns the *wording* of legal docs — engineering/AI drafts structure and flags
  overclaims but never finalizes legal text. Keep claims to "aligned with", never "compliant/certified".

## Cyber insurance
- **When:** early — it's a renewable policy, not point-in-time, so it doesn't gate on the final build.
- **Ask for:** a quote from any licensed broker; give them a **security posture report** (your
  controls, the Keystone tier, the pen-test plan). Bind before real user data.

## DPAs & sub-processor register
- **When:** before any third party touches sensitive data.
- **Do:** keep a **register** of every sub-processor that sees sensitive data (what data, why,
  where it's stored, retention). Sign a **DPA** with each. Review the **highest-sensitivity
  outbound flows** (e.g. sending documents to an OCR/AI vendor — plaintext sensitive data leaving
  your boundary) *before* they ship: data residency, retention, training-use, no-retention mode.

## The pen test (point-in-time — time it LATE)
- **When:** against the **near-final surface**, not early. A pen test on a skeleton goes stale
  as you build the real features and sensitive flows.
- **Do:** scope it to the real attack surface; triage findings; fix critical/high before Gate 2.
- This is usually the longest single lead on the path to opening — **schedule it as soon as the
  surface is stabilizing**, even though it runs last.

## Sequencing summary
Start counsel + insurance + DPAs **now**; build + prove the engineering slice in parallel;
fire the **pen test last**, on the near-final surface; then cross Gate 2.
