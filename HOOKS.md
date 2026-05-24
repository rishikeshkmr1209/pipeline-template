# Hooks

Hooks are Python scripts in `.github/hooks/` that fire on VS Code / Claude Code agent lifecycle events. They are **not** agent prompts — they handle infrastructure concerns like telemetry, observability, and environment safety.

All hooks receive JSON via stdin and return JSON via stdout (VS Code hook protocol).

---

## observability-hook.py

**Trigger:** `SessionStart`, `Stop`  
**Purpose:** Manages local `otel-collector` and `prometheus` processes around the orchestrator pipeline lifecycle.

- On `SessionStart`: starts otel-collector and prometheus if not already running (idempotent)
- On `Stop`: gracefully stops both processes
- Health-checks OtelCollector at `http://localhost:13133` and Prometheus at `http://localhost:9090/-/ready`

```python
# Key config paths
OTEL_CONFIG  = OBS_DIR / "otel-collector-config.yaml"
PROM_CONFIG  = OBS_DIR / "observability" / "prometheus" / "prometheus.yaml"
```

---

## otel-hook.py

**Trigger:** Per-agent start and stop events  
**Purpose:** Emits OpenTelemetry spans for each agent run, capturing:
- Agent type and model used
- Prompt tokens, completion tokens, total tokens
- Start time, end time, duration
- Pipeline feature ID (ticket number)

Tracks these pipeline agent prefixes:
```
"Agentic Flow 0" through "Agentic Flow 6"
```

This data feeds the **Execution Log** in `orchestration_tracker.md` and the Prometheus dashboards for cost/performance monitoring.

---

## guard-env-files.py

**Trigger:** Pre-commit / on-save  
**Purpose:** Prevents accidental commits of `.env` files, `.env.keys`, or any file containing raw secret patterns.

Returns a blocking error if a violation is detected — the commit does not proceed.

---

## eslint-on-save.py

**Trigger:** File save (`.ts`, `.tsx`, `.js` files)  
**Purpose:** Runs ESLint on the saved file and surfaces errors inline in the editor. Non-blocking — warnings are logged, errors are flagged but do not stop the save.

---

## hooks.json

Registers all hooks with VS Code / Claude Code:

```json
{
  "hooks": [
    { "event": "SessionStart", "script": "observability-hook.py" },
    { "event": "Stop",         "script": "observability-hook.py" },
    { "event": "AgentStart",   "script": "otel-hook.py" },
    { "event": "AgentStop",    "script": "otel-hook.py" },
    { "event": "PreCommit",    "script": "guard-env-files.py" },
    { "event": "FileSave",     "script": "eslint-on-save.py" }
  ]
}
```
