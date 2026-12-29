## Context

See proposal.md for why the meeting text has to be complete on copy and on templates.

`generateMeetingSummary` is the only formatter **Copiar resumen** uses today. The planning form already holds title, project, date, status, objective, agenda, participants, next steps, logistics, qualification, development notes, and lessons. Loading a saved meeting also returns `duration`. Requirements and tasks are not on that payload; they live on `GET /requirement` and `GET /task`, filtered by `projectId` and `meetingId`. The planning form does not load those lists, and the requirements panel on that form is not mounted.

The meetings table row is a list item: title, date, estimated duration, project, participants, execution, and qualification. Choosing a template already calls `GET /meeting/:id` because the row cannot build the old short summary. That get-by-id still does not include requirements or tasks.

`module-action-apply` already requires one meeting entity function, shared by **Copiar resumen** and meeting templates, on the form and on the table.

## Goals / Non-Goals

**Goals:**

- One formatter for the full meeting text.
- One recovery step that adds requirements and tasks, used by copy and by templates.
- Form actions read the current draft. Table actions read the saved meeting and stay on `/meetings`.

**Non-Goals:**

- Changing `GET /meeting/:id` to embed requirements and tasks.
- Loading requirements and tasks when the form or the table first opens.
- Adding **Copiar resumen** to the table.
- Offering meeting templates in the execution room.
- A new endpoint or dependency.

## Decisions

### One formatter, one recovery step

`generateMeetingSummary` stays the pure formatter. A shared builder receives the meeting fields, and when the meeting has both id and project it requests that meeting's requirements and tasks in parallel, then formats. **Copiar resumen**, the form template buttons, and the table template items all call that builder. A change to the text then lands on copy and on both template surfaces.

Alternative: format on each surface. Rejected because the table and the form would drift, which is the gap this change closes.

Alternative: add requirements and tasks to `GET /meeting/:id`. Rejected for this change because those lists already have their own endpoints, and copy or a template is an explicit action.

### The form uses the draft; the table reloads the saved meeting

On `/meetings/:id` and `/meetings/new`, copy and templates read the draft on screen, including unsaved edits. The real duration stays the value loaded or returned by the last save, because the form does not edit that field. A new meeting has no id, so the builder skips the two work requests.

On `/meetings`, a template first loads `GET /meeting/:id`, then the same builder. The list row is not enough. The action does not navigate to the form. The table still does not fetch each meeting just to render the row.

Alternative: open the form and copy from there. Rejected because the table action must stay on the list.

### Work requests happen at copy or template time

Requirements and tasks are fetched only when the owner copies or activates a meeting template, and only when id and project exist. The two requests run together. The form and the table do not pay that cost on every open.

Alternative: prefetch when the form opens. Rejected because that screen does not show those lists today.

### Empty optional blocks stay omitted

The formatter writes the agreed order and drops an optional heading when its value is empty. Tasks keep the `hecha` / `pendiente` mark. The development field is labeled **Cómo se desarrolló**. Objective markers stay as typed.

## Risks / Trade-offs

- [A work request fails] → The summary still copies; that block is omitted. Copy and templates keep the same fallback.
- [The table action needs three reads] → Get the meeting, then requirements and tasks together. Rendering the table still uses the list payload.
- [Unsaved form edits differ from the table] → The form summary follows the draft. The table summary follows the saved meeting. That matches where each action is taken.
- [A meeting has no project] → Skip the work requests and omit requirements and tasks. The rest of the summary still writes.

## Migration Plan

Frontend only. No data migration. Rollback is restoring the previous short summary and the previous template entity text.

## Open Questions

None.
