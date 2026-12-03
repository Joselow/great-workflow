## ADDED Requirements

### Requirement: Cancel leaves create mode and does not update the previous task
While a task is loaded in the form, the form SHALL show **Editar tarea**, **Actualizar**, and **Cancelar**. Activating **Cancelar** SHALL empty the form, SHALL hide **Cancelar** and **Actualizar**, and SHALL show **Crear tarea** and **Guardar**. The task that was loaded SHALL keep its stored name, description, completed flag, and requirement. The next save SHALL create a new task on the active project and MUST NOT update the task that was loaded before cancel. Saving while the form still shows **Editar tarea** SHALL update that same task and MUST NOT create a second one. A successful save SHALL return the form to **Crear tarea** and **Guardar**.

#### Scenario: Cancel then create
- **WHEN** the owner loads a task into the form, activates **Cancelar**, types a new name, and saves
- **THEN** the page SHALL create a new task with that name
- **AND** the previously loaded task SHALL keep the name and description it had before that edit
- **AND** the form SHALL show **Crear tarea** and **Guardar** before that save

#### Scenario: Save while still editing
- **WHEN** the owner loads a task into the form, changes its name, and activates **Actualizar** without canceling
- **THEN** that same task SHALL be stored with the new name
- **AND** no second task SHALL be created

#### Scenario: After a successful save the form is create
- **WHEN** the owner saves a task and the request succeeds
- **THEN** the form SHALL show **Crear tarea** and **Guardar**
- **AND** SHALL NOT show **Cancelar**
