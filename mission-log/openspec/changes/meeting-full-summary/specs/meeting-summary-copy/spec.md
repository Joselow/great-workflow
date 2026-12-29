## ADDED Requirements

### Requirement: Copiar resumen writes the full meeting
The meeting form SHALL offer **Copiar resumen**. The copied text SHALL be the full meeting summary. The first line SHALL be the heading `*_Reunión {title} - {project}_*`, or `*_Reunión {title}_*` when the meeting has no project. The next line SHALL show the date as `DD/MM/YYYY` and the time, and SHALL NOT include the estimated duration. The summary SHALL then include, in this order: **Estado**, **Objetivo**, **Agenda**, **Participantes**, **Información adicional**, **Requerimientos**, **Tareas**, **Siguientes pasos**, **Plataforma**, **Enlace**, **Acceso**, **Duración estimada**, **Duración real**, **Ejecutada**, **Objetivo logrado**, **Cómo se desarrolló**, and **Lecciones**. **Estado**, **Objetivo**, **Agenda**, and **Participantes** SHALL appear even when empty, using `-` for an empty body. An empty optional block SHALL be omitted. **Información adicional**, **Requerimientos**, **Tareas**, **Siguientes pasos**, **Plataforma**, **Enlace**, **Acceso**, **Duración real**, **Cómo se desarrolló**, and **Lecciones** are optional. **Siguientes pasos** SHALL appear after **Tareas** and before **Plataforma**. Each task line SHALL mark the task as `hecha` or `pendiente`. **Cómo se desarrolló** SHALL contain the meeting summary field that answers how the meeting went. The copied text SHALL keep the objective `*` and `_` markers. The writer SHALL receive that same text as markdown.

#### Scenario: A saved meeting copies the full summary
- **WHEN** the owner opens a saved meeting that has project, agenda, participants, additional info, a requirement, a completed task, a next step, platform, URL, access details, estimated duration, real duration, execution, qualification, development notes, and lessons, and activates **Copiar resumen**
- **THEN** the clipboard text SHALL include those fields in the order above
- **AND** `*Siguientes pasos:*` SHALL appear after `*Tareas:*` and before `*Plataforma:*`
- **AND** the date line SHALL NOT include the estimated duration
- **AND** the development notes SHALL appear under `*Cómo se desarrolló:*`

#### Scenario: Empty optional blocks stay out
- **WHEN** the owner activates **Copiar resumen** on a meeting with no additional info, no requirements, no tasks, no next steps, no platform, no URL, no access details, no real duration, no development notes, and no lessons
- **THEN** the copied text SHALL NOT include those optional headings
- **AND** SHALL still include **Estado**, **Objetivo**, **Agenda**, **Participantes**, **Duración estimada**, **Ejecutada**, and **Objetivo logrado**

#### Scenario: A new meeting copies the draft
- **WHEN** the owner fills a new meeting that has not been saved and activates **Copiar resumen**
- **THEN** the copied text SHALL use the current draft
- **AND** SHALL NOT include **Requerimientos** or **Tareas**

### Requirement: Copy recovers requirements and tasks of a saved meeting
When the meeting already has an id and a project, **Copiar resumen** SHALL include that meeting's requirements and tasks. Those lists SHALL come from the current saved meeting, filtered to that meeting. A meeting with no project, or a meeting that has not been saved, SHALL omit those two blocks. The rest of the summary SHALL use the data already on the form, including the real duration loaded with the meeting.

#### Scenario: Saved meeting with work items
- **WHEN** the owner opens a saved meeting that belongs to a project and that meeting has a requirement named "Contrato" and a pending task named "Enviar acta", then activates **Copiar resumen**
- **THEN** the copied text SHALL include `Contrato` under **Requerimientos**
- **AND** SHALL include `Enviar acta (pendiente)` under **Tareas**

#### Scenario: Meeting without a project
- **WHEN** the owner activates **Copiar resumen** on a saved meeting that has no project
- **THEN** the copied text SHALL NOT include **Requerimientos** or **Tareas**
