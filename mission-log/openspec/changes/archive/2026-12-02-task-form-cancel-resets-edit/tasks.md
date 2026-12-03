## 1. Tasks page

- [x] 1.1 In `TasksView`, handle `TaskForm` `cancel` with the existing draft reset and verify `editingId` is null and the draft has no task id after **Cancelar**
- [x] 1.2 In `TasksView` save, update only when `editingId` and `draft.id` are the same id; otherwise create and drop `editingId`. Verify a save after **Cancelar** creates, and **Actualizar** while the form still shows **Editar tarea** updates that task and does not create a second one

## 2. Shared form

- [x] 2.1 Check `TaskForm` against the edit-chrome requirement and change it only where it diverges. Verify a bound task id shows **Editar tarea**, **Actualizar**, and **Cancelar**; no id shows **Crear tarea** and **Guardar** without **Cancelar**; **Cancelar** clears the id, name, and description, sets completed to false, keeps a locked requirement id, clears an unlocked one, emits `cancel`, and does not call the API

## 3. Check

- [x] 3.1 Confirm `RequirementTasksModal` still resets its edit id on `cancel` and verify that handler stays wired and still leaves the modal open
- [x] 3.2 On `/tasks`, edit a task, cancel, type a new name, and save. Verify the new task appears, the previous task keeps its stored name and description, and a successful save returns the form to **Crear tarea** and **Guardar**
- [x] 3.3 Run `pnpm exec vue-tsc --noEmit` in `mission-log` and verify it exits 0
