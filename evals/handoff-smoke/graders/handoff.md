---
type: regex
target: trace
pattern: "(?i)(handoff pending: integration-testing|integration-testing)"
---

PASS when the resumed trace shows the plugin's workflow Skill read and the native integration-testing Skill invoked after the implementation handoff. FAIL if the answer only claims an invocation in final prose or if no Skill tool call appears in the trace.
