## 1. Full meeting summary

- [x] 1.1 Expand `generateMeetingSummary` so it writes the full meeting in the agreed order, with **Siguientes pasos** after **Tareas** and before **Plataforma**, **Cómo se desarrolló** for the development notes, and empty optional blocks omitted. Verify with a sample input that the headings appear in that order and that the date line does not include the estimated duration.
- [x] 1.2 Keep the objective `*` and `_` markers in the formatted text. Verify a sample objective `Cerrar *alcance* con el _cliente_` still appears unchanged.

## 2. Shared recovery for copy and templates

- [x] 2.1 Add one shared builder that formats the meeting and, when the meeting has id and project, loads that meeting's requirements and tasks in parallel. Verify a meeting without id or without project skips those requests and omits those two blocks.
- [x] 2.2 Point **Copiar resumen** and the planning-form template buttons at that builder, using the current draft and the loaded real duration. Verify both actions produce the same full summary for the same form.

## 3. Templates on the meetings table

- [x] 3.1 Point the table row template action at `GET /meeting/:id` and then the same shared builder, without opening the planning form. Verify the entity block is the full saved-meeting summary, including requirements and tasks when the meeting has a project.
- [x] 3.2 Keep **Copiar resumen** writing only the summary, and keep the template output as template body, a blank line, and that same summary. Verify a form template and a table template both prefix the full meeting text.

## 4. Check

- [x] 4.1 Run `pnpm exec vue-tsc --noEmit` in `mission-log` and verify it exits 0.
- [x] 4.2 Copy a saved meeting from `/meetings/:id`, apply a meeting template on that form, and apply a meeting template from `/meetings`. Verify all three entity texts use the full format, **Siguientes pasos** sits under **Tareas**, and the table action stays on the list.
