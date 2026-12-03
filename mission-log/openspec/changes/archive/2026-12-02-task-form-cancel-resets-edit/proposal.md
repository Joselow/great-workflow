## Why

En producción, editar una tarea, cancelar y guardar otra no crea la nueva: actualiza la anterior y pisa su nombre y descripción. El formulario ya pasa a «Crear tarea» y «Guardar», pero la página sigue con el id de la tarea editada, así que la interfaz miente y se pierde información.

## What Changes

- Cancelar en la página de tareas sale de verdad del modo edición: se suelta el id de la tarea seleccionada junto con el borrador.
- El siguiente guardado crea una tarea nueva y no modifica la que estaba abierta antes de cancelar.
- Mientras hay una tarea seleccionada, el formulario sigue en edición («Editar tarea», «Actualizar», «Cancelar»). Después de cancelar o de un guardado exitoso, muestra creación («Crear tarea», «Guardar») y no queda ningún destino de actualización.
- El modo visible del formulario compartido y la acción de guardado del padre usan la misma señal, para que la apariencia de creación no esconda un update.

## Capabilities

### New Capabilities

### Modified Capabilities

- `tasks-view`: Cancelar termina la edición. El siguiente guardado crea una tarea. La tarea que se estaba editando conserva lo ya guardado.
- `requirement-task-forms`: El cromo de edición aparece solo mientras el borrador tiene id de tarea. Cancelar limpia ese id, vacía los campos y emite cancel sin llamar a la API. El padre que actualiza una tarea seleccionada suelta esa selección al recibir cancel.

## Impact

- `mission-log`: `TasksView.vue` debe atender `cancel` de `TaskForm` y limpiar `editingId` antes del siguiente guardado. `TaskForm.vue` mantiene el modo atado al id del borrador.
- `RequirementTasksModal.vue` ya reinicia el borrador en cancel; ese comportamiento se conserva.
- Los formularios de tareas de la reunión no entran en este cambio: no ponen id en el borrador, así que no muestran Cancelar.
- Sin cambio de API, de esquema ni de dependencias.
