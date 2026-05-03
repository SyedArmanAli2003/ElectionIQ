# Build ElectIQ — Election Process Assistant

This plan outlines the approach to building a single-page web application called "ElectIQ" to help users understand the election process. The app will be built using HTML, CSS, and JavaScript without frameworks, and will incorporate specific UI components, animations, a chatbot, and unit tests.

## User Review Required
Please review the plan to ensure all sections, color schemes, and functional requirements are accurately captured.

## Open Questions
- Do you have specific credentials for `firebaseConfig.js` that you would like me to use, or should I leave placeholders for you to fill in?

## Proposed Changes

### Configuration
#### [NEW] constants.js
Centralized data containing:
- `ELECTION_DATE` set to November 4, 2026.
- `QUIZ_QUESTIONS` array of 5 multiple-choice questions.
- `TIMELINE_EVENTS` array of 10 milestones.
- `CHATBOT_RESPONSES` object with keyword mappings.
- `DID_YOU_KNOW` array of 4 facts.

#### [NEW] firebaseConfig.js
Will contain the Firebase configuration.

### UI & Styling
#### [NEW] index.html
Semantic HTML structure including:
- Security headers and accessibility tags (`aria-live`, `aria-label`).
- Splash screen.
- Navigation bar with dark/light mode toggle.
- Home View (countdown, cards, facts ticker, demographic chart).
- Process Guide View (6 expandable steps).
- Timeline View (horizontal scrollable with interactive milestones).
- Quiz View (interactive quiz with score feedback).
- Chatbot floating widget.

#### [NEW] styles.css
Styling using the specific color palette (Deep navy, gold, white, green).
- Implementation of dark/light mode functionality.
- CSS transitions for animations (Splash screen, hover effects, chatbot typing).
- Responsive layout prioritizing a premium and accessible design.

### Application Logic
#### [NEW] script.js
Core functionality with:
- Cached DOM elements and JSDoc comments.
- Splash screen timing.
- SPA navigation (hiding/showing sections).
- Live countdown calculation.
- Rotating facts ticker.
- Google Charts integration for the Donut chart.
- Process guide accordion logic.
- Timeline interactivity.
- Quiz state management and scoring.
- Chatbot logic, keyword matching, typing animation, rate limiting, and Firebase logging.

### Testing
#### [NEW] test.js
Console-based testing implementing the 10 required unit tests:
1. Countdown returns positive days.
2. Quiz score calculation.
3. Correct answer CSS class application.
4. Wrong answer behavior.
5. Chatbot "register" keyword.
6. Chatbot "vote" keyword.
7. Input sanitizer logic.
8. Rate limiter logic.
9. Dark mode toggle logic.
10. Timeline highlighting logic.

## Verification Plan

### Automated Tests
- The tests defined in `test.js` will run and output their results in the browser's developer console upon loading the page.

### Manual Verification
- Verify the splash screen fades out appropriately.
- Navigate through all tabs (Home, Process, Timeline, Quiz).
- Confirm the countdown timer is ticking.
- Interact with the chatbot, including specific keywords.
- Take the quiz and observe feedback.
- Toggle between light and dark modes.
- Assess responsive layout and styling fidelity.
