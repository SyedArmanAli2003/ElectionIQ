# ElectIQ — Election Process Assistant (v2)

ElectIQ is a complete, interactive single-page web application designed to help users understand the democratic election process, timelines, and steps in an easy-to-follow way. It aims to empower citizens by making election information accessible, engaging, and localized.

## Features

- **Interactive UI**: A fully responsive, accessible UI built with plain HTML, CSS, and JS (No frameworks). Features a dark/light mode toggle, dynamic text scaling (A-/A/A+), and language translation (English, Hindi, Spanish, French, Arabic).
- **Home Dashboard**: Features a live countdown to the next election using `requestAnimationFrame`, a rotating "Did You Know?" fact ticker, a Google Charts Voter Demographics donut chart, and a live "Trending Topics" list powered by Firebase.
- **Process Guide**: A 6-step accordion guide explaining the election process from Registration to Certification. Includes a "Read Aloud" feature powered by the Web Speech API for accessibility.
- **Visual Timeline**: A horizontal interactive timeline showing milestones and their states (Past, Current, Future). It also includes a detailed Google Charts Gantt-style timeline.
- **Interactive Quiz**: Test your knowledge with a 5-question timed quiz. Features immediate color-coded feedback, a 30-second auto-advance timer, a final score screen with a performance bar chart, and Firebase score logging.
- **Am I Ready? Checklist**: A personalized readiness checklist. State is saved using `localStorage`. Includes a "Find My Polling Station" button utilizing the browser's Geolocation API to open Google Maps.
- **Smart Chatbot**: A floating assistant that responds to keywords, shows typing animations, implements rate limiting, and sanitizes input. All queries are logged to Firebase Realtime Database.
- **Admin Panel**: A hidden, PIN-protected (`2024`) dashboard to view real-time Firebase data (Queries and Scores). Session is protected via `sessionStorage` and expires after 30 minutes.

## Integrations

- **Google Fonts**: Inter & Playfair Display.
- **Google Material Icons**.
- **Google Charts**: Donut, Gantt (Timeline), and Bar charts.
- **Firebase**: Database (Realtime logging and fetching) & Analytics (Page view tracking).
- **Web APIs**: `localStorage`, `sessionStorage`, `Geolocation`, `speechSynthesis`, `requestAnimationFrame`.

## How to Use

1. Simply open the `index.html` file in any modern web browser. Since the project uses no frameworks or build tools, it will run natively.
2. Ensure you have an active internet connection to load the Google Fonts, Icons, Charts, and Firebase APIs.
3. For the **Admin Panel**, scroll to the footer, click the slightly faded "Admin" link, and enter the PIN `2024`.

## Development & Testing

- Unit tests run automatically in the console when the page loads. Open your browser's Developer Tools (F12) to see the `✅ PASS` or `❌ FAIL` logs for the 12 core test suites.
- The app uses CSS custom properties (`:root`) for easy theming and color adjustments.

---
*Built for the Google Prompt Wars Hackathon.*
