## ADDED Requirements

### Requirement: The task form shows edit only while a task id is bound
When the bound draft has a task id, the form SHALL show the heading **Editar tarea**, a **Cancelar** control, and a submit labeled **Actualizar**. When the draft has no task id, the form SHALL show **Crear tarea**, SHALL label submit **Guardar**, and SHALL NOT show **Cancelar**. Activating **Cancelar** SHALL clear the task id, the name, and the description, SHALL set completed to false, SHALL emit cancel, and MUST NOT perform an HTTP request. When the requirement is locked, **Cancelar** SHALL keep the requirement id the parent supplied. When it is not locked, **Cancelar** SHALL set the requirement id to null. A parent that would update the bound task SHALL, on cancel, drop that task before the next save. The next save SHALL create a task and MUST NOT update the task that was bound before cancel.

#### Scenario: Edit chrome
- **WHEN** the parent binds a draft that has a task id
- **THEN** the form SHALL show **Editar tarea**, **Actualizar**, and **Cancelar**

#### Scenario: Create chrome
- **WHEN** the parent binds a draft that has no task id
- **THEN** the form SHALL show **Crear tarea** and **Guardar**
- **AND** SHALL NOT show **Cancelar**

#### Scenario: Cancel emits and does not call the API
- **WHEN** the owner activates **Cancelar**
- **THEN** the form SHALL emit cancel
- **AND** the draft SHALL have no task id
- **AND** the name and description SHALL be empty
- **AND** the form SHALL NOT have called the API

#### Scenario: Cancel on a locked requirement
- **WHEN** the parent locked the requirement and the owner activates **Cancelar**
- **THEN** the draft requirement id SHALL stay the one the parent supplied

#### Scenario: Next save after cancel creates
- **WHEN** a parent had bound a task id, receives cancel, and then the owner saves a new name
- **THEN** the parent SHALL create a task
- **AND** MUST NOT update the task that was bound before cancel
