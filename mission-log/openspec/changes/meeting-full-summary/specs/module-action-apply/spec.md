## MODIFIED Requirements

### Requirement: Meeting templates are buttons on the planning form and items in the row menu
On the meeting planning form, each offered template MUST be its own button. **Copiar resumen** MUST remain and MUST still write only the meeting summary. The meetings table actions menu MUST list those same templates and MUST still offer **Eliminar**. Choosing a template from that menu MUST apply it to that saved meeting and MUST NOT open the planning form. The meeting entity block of that action MUST be the same full meeting summary **Copiar resumen** would write for that meeting, including requirements, tasks, next steps, logistics, duration, qualification, development notes, and lessons when those values exist. The execution room, including its notebook, MUST NOT offer these template controls.

#### Scenario: Buttons sit with the summary copy
- **WHEN** the planning form has one offered template named "Correo"
- **THEN** the form SHALL show a "Correo" button
- **AND** SHALL still show **Copiar resumen**

#### Scenario: Table menu lists the template and delete
- **WHEN** the owner opens a meeting row's actions menu and "Correo" is an offered meeting template
- **THEN** the menu SHALL offer "Correo" and **Eliminar**

#### Scenario: A table action uses that meeting
- **WHEN** the owner chooses "Correo" from the menu of a meeting titled "Sync"
- **THEN** the entity block SHALL be the full summary **Copiar resumen** would write for "Sync"
- **AND** the planning form SHALL stay closed

#### Scenario: The execution room stays without templates
- **WHEN** the owner is in the execution room
- **THEN** the room SHALL NOT offer a meeting template control

### Requirement: Entity content comes from one function per module
Meeting entity content MUST be the same full meeting summary **Copiar resumen** writes. On the planning form, that summary MUST use the current draft. On the meetings table, that summary MUST use the saved meeting of the chosen row. Requirement entity content MUST be the requirement name. Task entity content MUST be the task name, and when the task has a description MUST also include that description after a blank line, matching the text the task's description control writes. Log entity content MUST be the same text the log **Info** control writes. Each module's entity content MUST be produced in one place, so a change to that text changes both the existing control and the template output. **Copiar resumen** and **Info** MUST keep writing only their entity content.

#### Scenario: Meeting action matches the summary
- **WHEN** the owner activates a text template whose body is "Preparar" on a planning form
- **THEN** the writer SHALL show "Preparar", a blank line, and the same full summary **Copiar resumen** would write for that form

#### Scenario: Table action matches the saved meeting summary
- **WHEN** the owner activates a text template whose body is "Preparar" from the table menu of a saved meeting
- **THEN** the writer SHALL show "Preparar", a blank line, and the same full summary **Copiar resumen** would write for that saved meeting
- **AND** the planning form SHALL stay closed

#### Scenario: Task with a description
- **WHEN** the owner activates a template on a task named "Enviar acta" whose description is "Antes del viernes"
- **THEN** the entity block SHALL be the same text the description control writes for that task

#### Scenario: Task without a description
- **WHEN** the owner activates a template on a task named "Enviar acta" that has no description
- **THEN** the entity block SHALL include "Enviar acta"
- **AND** the description control SHALL stay hidden

#### Scenario: Copiar resumen stays the summary alone
- **WHEN** the owner activates **Copiar resumen**
- **THEN** the writer SHALL show the meeting summary
- **AND** SHALL NOT prefix it with a template body
