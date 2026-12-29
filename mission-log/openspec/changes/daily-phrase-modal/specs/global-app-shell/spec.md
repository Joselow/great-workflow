## ADDED Requirements

### Requirement: The authenticated shell can show the daily phrase
The authenticated app shell SHALL be the place that starts the daily phrase check. Login, register, and the public card view MUST NOT show the phrase modal. The meeting execution room MUST NOT show the phrase modal. Navigating between authenticated routes the same day MUST NOT open the modal again after it has already been shown that day.

#### Scenario: Authenticated shell
- **WHEN** the owner enters an authenticated route that is not the meeting execution room, and the phrase has not been shown today
- **THEN** the shell SHALL show the daily phrase modal after a phrase is obtained

#### Scenario: Auth and public pages
- **WHEN** the visitor is on login, register, or a public card
- **THEN** the phrase modal SHALL NOT appear

#### Scenario: Execution room
- **WHEN** the owner is on the meeting execution room
- **THEN** the phrase modal SHALL NOT appear

#### Scenario: Route change the same day
- **WHEN** the phrase was already shown today and the owner moves to another authenticated route
- **THEN** the phrase modal SHALL NOT open again
