## 1. Phrase source

- [x] 1.1 Add the phrase type `{ text, author }` and a provider list with the Positive API and DummyJSON mappings. Verify a Positive API body becomes `{ text, author: null }` and a DummyJSON body becomes `{ text: quote, author }`
- [x] 1.2 Add the composable that picks a provider at random, fetches with `fetch`, and normalizes the result. Verify it does not use `apiApp`, tries the other provider once when the first fails, and returns no phrase when both fail or the text is empty

## 2. Daily gate and modal

- [x] 2.1 Store and read only one `YYYY-MM-DD` value through the existing `localStorage` helpers and `currentDate()`. Verify a stored date equal to today skips the fetch, and a missing or older date allows it
- [x] 2.2 Add the phrase modal on `ModalBase`. Verify it shows the text, shows the author only when it is a non-empty string, and closes when the backdrop is clicked
- [x] 2.3 Write today's date only after the modal opens with a phrase. Verify a failed fetch leaves the stored date unchanged

## 3. Shell

- [ ] 3.1 Mount the daily phrase flow in the authenticated shell in `App.vue`. Verify login, register, the public card, and the meeting execution room do not show the modal
- [ ] 3.2 On the first authenticated entry of the day, verify the modal appears once, a later visit the same day does not show it, and moving between authenticated routes does not open it again

## 4. Check

- [x] 4.1 Run `pnpm exec vue-tsc --noEmit` in `mission-log` and verify it exits 0
