## Purpose

Shows one phrase the first time the owner enters the authenticated app on a local calendar day, and stays quiet for the rest of that day.

## ADDED Requirements

### Requirement: The phrase appears once per local day
On the first entry of a local calendar day, the app SHALL show a modal with one phrase. The stored value SHALL be only the date of the last day the phrase was shown, in `YYYY-MM-DD`. The app SHALL compare that date with the current local date. When the dates differ, or when no date is stored, the app SHALL fetch a phrase, show the modal, and then store today's date. When the dates are equal, the app MUST NOT show the modal and MUST NOT fetch a phrase. The app MUST NOT accumulate dates or increment a counter.

#### Scenario: First entry of the day
- **WHEN** the owner enters the authenticated app and the stored date is missing or is not today
- **THEN** the app SHALL show the phrase modal
- **AND** the stored value SHALL become today's local date

#### Scenario: Later entry the same day
- **WHEN** the owner enters the authenticated app and the stored date is today
- **THEN** the app SHALL NOT show the phrase modal
- **AND** SHALL NOT request a phrase

#### Scenario: Next day
- **WHEN** the stored date is yesterday and the owner enters the authenticated app
- **THEN** the app SHALL show a new phrase modal
- **AND** the stored value SHALL become today's local date

### Requirement: A phrase is fetched from one of two sources and normalized
When a phrase is needed, the app SHALL choose at random between `https://www.positive-api.online/phrase/esp` and `https://dummyjson.com/quotes/random`. The Positive API response SHALL map `text` to the phrase text and SHALL use a null author. The DummyJSON response SHALL map `quote` to the phrase text and `author` to the author. Both results SHALL become `{ text, author }`, where `author` is a string or null. If the chosen source fails or returns an empty text, the app SHALL try the other source once. If both fail, the app MUST NOT show the modal and MUST NOT store today's date.

#### Scenario: Spanish phrase
- **WHEN** the chosen source is the Positive API and it returns a text
- **THEN** the modal SHALL show that text
- **AND** SHALL NOT show an author

#### Scenario: English quote
- **WHEN** the chosen source is DummyJSON and it returns a quote and an author
- **THEN** the modal SHALL show that quote
- **AND** SHALL show that author

#### Scenario: Chosen source fails
- **WHEN** the chosen source fails and the other source returns a phrase
- **THEN** the modal SHALL show the phrase from the other source

#### Scenario: Both sources fail
- **WHEN** both sources fail
- **THEN** the app SHALL NOT show the phrase modal
- **AND** the stored date SHALL stay as it was

### Requirement: The modal shows the phrase and closes from the backdrop
The modal SHALL show the phrase text. When the author is a non-empty string, the modal SHALL show that author. When the author is null, the modal SHALL show only the phrase. Clicking outside the modal SHALL close it. The modal SHALL use the existing modal surface of the app.

#### Scenario: Phrase with author
- **WHEN** the phrase has an author
- **THEN** the modal SHALL show the phrase and the author

#### Scenario: Phrase without author
- **WHEN** the phrase author is null
- **THEN** the modal SHALL show the phrase
- **AND** SHALL NOT show an author line

#### Scenario: Click outside
- **WHEN** the phrase modal is open and the owner clicks outside it
- **THEN** the modal SHALL close
