## Context

See proposal.md for why the app shows one phrase on the first entry of the day.

The authenticated shell lives in `App.vue`. Login, register, and the public card render outside that shell. The meeting execution room uses `meta.bare` and also skips the shell chrome. `ModalBase` already closes on a backdrop click and on Escape. `getStoredData` / `setStoredData` already wrap `localStorage`. `currentDate()` already returns the local date as `YYYY-MM-DD`.

The app HTTP client attaches the session token and turns failures into toasts. The phrase providers are public third-party URLs and must not go through that client.

Positive API returns `{ text }`. DummyJSON returns `{ quote, author }`.

## Goals / Non-Goals

**Goals:**

- Check the stored date once when the authenticated shell is active, not on every route view.
- Normalize both providers behind one phrase shape so a later provider is a new mapping, not a new modal.
- Keep the day unmarked when no phrase could be shown.

**Non-Goals:**

- Storing phrases in `logger-brain` or in the database.
- Showing the modal on login, register, the public card, or the meeting execution room.
- A history of past phrases, a manual refresh, or a language setting.
- A new dependency.

## Decisions

### The shell starts the check

`App.vue` mounts one daily-phrase modal beside the other shell chrome, and only in the authenticated shell branch. That is the first entry the spec describes. Individual views do not import it.

Alternative considered: check on every route component. That would repeat the request logic and could open the modal again while moving around the app.

### One composable owns fetch, normalize, and the daily gate

A composable reads the stored date, compares it with `currentDate()`, and, when a phrase is due, picks a provider at random, fetches it, and returns `{ text, author }`. The provider list is data: URL plus a mapper. Adding a provider means adding one entry with its mapping.

The request uses `fetch`, not `apiApp`. The phrase call must not send the app token and must not raise the app error toast.

Alternative considered: call the providers from the modal component. The modal should only render the phrase it is given.

### The date is written only after a phrase is shown

The stored key holds one date string. It is written when the modal opens with a real phrase. A failed fetch leaves the previous date, so a later visit the same day can try again. If the chosen provider fails, the composable tries the other provider once before giving up.

Alternative considered: mark the day as soon as the check starts. A network failure would then hide the phrase until tomorrow.

### The modal reuses ModalBase

The phrase modal uses `ModalBase` with the existing close-on-backdrop behavior. It shows the text and, only when `author` is a non-empty string, the author. No extra actions.

## Risks / Trade-offs

- [A provider is down or blocks the browser] → Try the other provider once. If both fail, show nothing and leave the date unchanged.
- [The third-party response shape changes] → The mapper rejects an empty text and treats that as a failed source.
- [localStorage is cleared or another browser is used] → The phrase can appear again that day. The spec stores the date only in this browser.
- [The owner opens the execution room as the first page of the day] → The room does not show the modal. The next authenticated shell route that day can still show it, because the date was not stored.

## Migration Plan

Frontend only. No data migration. Rollback is removing the shell mount, the composable, and the modal. The stored date can remain unused in `localStorage`.

## Open Questions

None.
