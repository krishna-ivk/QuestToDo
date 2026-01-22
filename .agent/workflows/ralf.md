# 🔄 RALF (Ralph) Development Loop - IdeaIQ

> **RALF** = Iterative AI Agent Development Methodology  
> One task → Implement → Test → Commit → Exit → Fresh context → Repeat

---

## ⚙️ How It Works

```
┌─────────────────────────────────────────────────────────────────┐
│                      RALF LOOP                                  │
│                                                                 │
│   ┌─────────┐    ┌─────────┐    ┌─────────┐    ┌─────────┐    │
│   │  READ   │───▶│ EXECUTE │───▶│  TEST   │───▶│ COMMIT  │    │
│   │  PLAN   │    │  TASK   │    │         │    │ & EXIT  │    │
│   └─────────┘    └─────────┘    └─────────┘    └─────────┘    │
│        ▲                                             │         │
│        │                                             │         │
│        └─────────── LOOP RESTARTS ◀──────────────────┘         │
│                   (Fresh Context)                              │
└─────────────────────────────────────────────────────────────────┘
```

---

## 📋 Three Phases

### Phase 1: Requirements ✅ (Already Done)
- Human-LLM conversation to define features
- Created: `SPEC.md`, `PLAN.md`, User Stories
- **Status**: Complete

### Phase 2: Planning ✅ (Already Done)
- Generated `IMPLEMENTATION_PLAN.md` with prioritized tasks
- Created story files with technical tasks
- **Status**: Complete

### Phase 3: Building 🔄 (Current Phase)
- Agent reads `IMPLEMENTATION_PLAN.md`
- Picks **ONE** task (highest priority, unblocked)
- Implements it
- Runs tests/verification
- Updates plan to mark done
- Commits changes
- **Exits** (fresh context for next iteration)

---

## 🚀 Running the RALF Loop

### Option 1: Manual Loop (Recommended for learning)
Run each iteration manually by invoking the agent with:
```
/ralf
```

### Option 2: Automated Script
Use the `ralf.bat` script (created below) to run continuously.

---

## 📝 Files Used by RALF

| File | Purpose |
|------|---------|
| `IMPLEMENTATION_PLAN.md` | Task list - Agent reads & updates this |
| `PROMPT.md` | Instructions for each loop iteration |
| `RALF_LOG.md` | Log of completed iterations |
| `.agent/stories/*` | Detailed task specifications |

---

## 🎯 Core Principles

1. **Context Scarcity**: Load only what's needed for current task
2. **Disposable Plans**: Regenerate if drifted, don't salvage stale plans
3. **Backpressure > Direction**: Tests/builds reject bad output automatically
4. **One Task Per Loop**: Fresh context prevents reasoning degradation

---

## ✅ RALF Loop Checklist (Per Iteration)

```
□ Read IMPLEMENTATION_PLAN.md
□ Identify top incomplete task (P0 first, respecting dependencies)
□ Read relevant story file
□ Implement the task
□ Run verification steps
□ Update IMPLEMENTATION_PLAN.md (mark done, note discoveries)
□ git add & commit with message
□ Exit (do not continue to next task)
```

---

## 📊 When to Stop

The loop completes when:
- All tasks in `IMPLEMENTATION_PLAN.md` are marked ✅
- All feature tests pass
- MVP tag (`v1.0.0-mvp`) is created

---

*To start: Use `/ralf` command or run `ralf.bat`*
