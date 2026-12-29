## Why

**Copiar resumen** y las plantillas de reunión todavía arman un texto corto. Ese texto tiene que llevar la reunión completa, con el mismo formato, tanto dentro del formulario (`/meetings/:id`) como desde la tabla (`/meetings`).

## What Changes

- **Copiar resumen** escribe la reunión completa: estado, objetivo, agenda, participantes, información adicional, requerimientos, tareas, siguientes pasos, plataforma, enlace, acceso, duración estimada, duración real, ejecutada, objetivo logrado, cómo se desarrolló y lecciones.
- El encabezado de calificación pasa a **Cómo se desarrolló**, porque ese campo responde cómo fue y cómo se desarrolló la reunión.
- `*Siguientes pasos:*` queda debajo de `*Tareas:*` y antes de `*Plataforma:*`.
- Las plantillas de reunión usan ese mismo texto como contenido de la entidad. El cuerpo de la plantilla sigue yendo primero.
- En el formulario, plantilla y **Copiar resumen** leen el borrador actual. En la tabla, la plantilla recupera la reunión guardada y no abre el formulario.
- Requerimientos y tareas se piden al copiar o al accionar una plantilla, porque no vienen en la reunión cargada. El resto del texto sale de lo que ya está en pantalla o en `GET /meeting/:id`.
- Una reunión nueva, todavía sin id, copia y acciona plantilla con el borrador y sin esas dos listas.

## Capabilities

### New Capabilities

### Modified Capabilities

- `meeting-summary-copy`: **Copiar resumen** escribe la reunión completa en el formato acordado, conserva el énfasis del objetivo y omite bloques vacíos.
- `module-action-apply`: Las plantillas de reunión, en el formulario y en la tabla, usan el mismo texto completo que **Copiar resumen**.

## Impact

- `mission-log`: el formateador del resumen, el armado compartido que recupera requerimientos y tareas, **Copiar resumen** y las plantillas del formulario, y las plantillas del menú de la tabla.
- `logger-brain`: sin cambio de contrato. Se reutilizan `GET /meeting/:id`, `GET /requirement` y `GET /task`.
- La sala de ejecución sigue sin plantillas de reunión.
