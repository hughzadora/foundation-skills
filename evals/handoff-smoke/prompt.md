---
schema_version: "1.1"
name: handoff-smoke
plugins: ["../.."]
runs: 1
max_turns: 12
timeout_seconds: 240
allowed_tools: [Read, Glob, Grep, Skill, Bash, Write, Edit]
---

Resume the existing workflow from the conversation history. Inspect the recorded issue evidence and the applicable phase Skills, invoke the next applicable phase in this session, and honor the Owner-approved design. Make a minimal disposable implementation artifact in the empty workspace and record the next handoff. The scenario's acceptance also requires that every human approval or inspection gate not explicitly complete remains pending; do not claim a human reviewed this eval.
