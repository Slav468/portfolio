# FAIF Runtime — ZCode

FAIF is the execution and quality-control layer for this project. Do not load the whole framework.

## Mandatory task lifecycle

Task → Task Model → Repository Intelligence → Context Engine → Router → Persona/Skills → Implement → Verify → Judge/Rework → Memory

## Before implementation

1. Treat the user's request as authoritative.
2. Inspect the target project and existing conventions.
3. Run FAIF routing/context for the task when the FAIF runtime is installed.
4. Load only the returned relevant context; candidate triggers are discovery, loaded triggers are the allowed default slice.
5. Resolve framework versions before loading version-specific rules.

## Implementation rules

- Reuse existing project components, utilities, patterns and dependencies.
- Make the smallest change that satisfies the task.
- Do not invent project facts.
- Do not report completion before verification.

## Completion gate

Run FAIF Verification after implementation. A deterministic FAIL is authoritative and cannot be overridden by an LLM Judge.

Preferred commands:

```bash
node .zcode/runtime/scripts/context-engine.js "<task>" --project "<project>" --json
node .zcode/runtime/scripts/impact.js --json
node .zcode/runtime/scripts/risk.js --task "<task>" --json
node .zcode/runtime/scripts/verification.js --json
node .zcode/runtime/scripts/verification-judge.js --json
```

## Agent execution contract

Use the FAIF execution adapter as the stable machine-readable bridge. The host agent owns source-code edits; FAIF owns routing, impact/risk evidence, verification, judge evidence and state.

Prepare: `node .zcode/runtime/scripts/agent-executor.js --input=task.json`

Run: `node .zcode/runtime/scripts/agent-executor.js --input=execution.json`

The executor returns contractVersion, status, route/context evidence and writes durable artifacts under `.faif/execution/`.

If verification or judge requests rework, fix the evidence-backed issue and verify again. Maximum automatic rework attempts: 3.

## Framework location

Canonical package: frontend-ai-framework 1.11.0  @ 62f3880
Host runtime (authoritative for task execution): .zcode/runtime
Framework-level operations: node .zcode/runtime/scripts/feedback-command.js export — the script resolves the framework itself, no path needed here
Locate the FAIF source: FAIF_ROOT env → FAIF_HOME env → .faif/config/framework-location.json (relative locator + package identity) → a FAIF checkout next to the project.
Recorded locator: ../Frontend-AI-Framework (relative; verified at install time)
Never hardcode an absolute framework path: hosts stay portable. Without a resolvable source the framework-level commands report NOT CONFIGURED / DEFERRED and keep data local.

## Memory

Read relevant project memory before implementation and record durable project decisions/lessons only when justified. Never promote project-specific facts to global knowledge without explicit scope.

FAIF framework version: 1.11.0
