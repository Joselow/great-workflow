## Context

See proposal.md for why a canceled edit on `/tasks` overwrites the previous task.

`TaskForm` decides its chrome from `draft.id`: with an id it shows **Editar tarea**, **Actualizar**, and **Cancelar**; without an id it shows **Crear tarea** and **Guardar**. **Cancelar** already clears that id and emits `cancel`. It does not call the API.

`TasksView` decides the request from a separate `editingId`. `onEdit` sets both `editingId` and `draft.id`. `onSave` calls update whenever `editingId` is set. The view never listens to `cancel`, so after **Cancelar** the chrome is create and `editingId` still points at the previous task. The next save is a PUT of that task.

`RequirementTasksModal` already listens to `cancel` and replaces the draft, clearing its own `editingId`. The meeting task forms do not put a task id on the draft, so they never show **Cancelar**.

## Goals / Non-Goals

**Goals:**

- On `/tasks`, **Cancelar** drops the update target in the same action that returns the form to create chrome.
- A save the user sees as **Guardar** creates a task. A save the user sees as **Actualizar** updates the task still loaded in the form.
- The requirement modal keeps its current cancel behavior.

**Non-Goals:**

- Changing the meeting task forms. They track edit with their own ids and do not show this cancel control.
- Changing the task API, the list filters, or the requirement selector.
- Redesigning the two **Cancelar** buttons. Both already run the same cancel action.

## Decisions

### The visible label is the operation

`TasksView` keeps `editingId` for the task being edited, and it must clear that id when the form emits `cancel`, using the same reset it already uses after a successful save and when the active project changes.

`onSave` updates only when `editingId` is set and `draft.id` is that same id. If the draft has no id, the save creates a task and discards `editingId`. That is the guard for this incident: create chrome cannot send an update, even if a future change clears the draft and forgets the id again.

Alternative considered: only wire `@cancel` and leave `onSave` keyed solely on `editingId`. That fixes today's click path and still allows the two signals to diverge. The guard is small and it is what stops the data loss.

Alternative considered: delete `editingId` and update whenever `draft.id` is set. The modal and the tasks page would then share one signal, but every parent would need to change at once, including parents that edit without putting an id on the draft. Out of scope.

### The form keeps clearing its own draft

`TaskForm` already clears the draft and then emits `cancel`. The parent reset runs on that event and replaces the draft with an empty one. For an unlocked form the empty draft has no requirement. For a locked form, `RequirementTasksModal` already restores the locked requirement id in its own cancel handler, after the form's clear. Leave that order as it is.

### The modal stays as it is

`RequirementTasksModal` already drops `editingId` on cancel. Do not rework it. Its save path still updates only while `editingId` is set, and cancel clears that id before the user can type a new task.

## Risks / Trade-offs

- [A parent other than `TasksView` shows edit chrome and ignores `cancel`] → The shared requirement says that parent must drop the bound task on cancel. This change implements that on `TasksView`, which is the parent that has the incident. The modal already complies. The meeting forms do not show the control.
- [Cancel wipes a name the user typed after opening edit] → That is the current **Cancelar** behavior and it stays. The fix is that the next typed task is created, not that cancel preserves a half-written edit.
- [The guard creates when the ids disagree] → That prefers a new row over overwriting a stored task. Overwriting is the failure this change exists to stop.

## Migration Plan

Frontend only. No data migration and no API change. Rollback is reverting the view's cancel handling and the save guard.

## Open Questions

None.
