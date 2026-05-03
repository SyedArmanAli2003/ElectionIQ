# Implementation Plan: ElectIQ v2

This plan outlines the significant upgrades required to build ElectIQ v2 based on the expanded requirements, including new features, Google Services integrations, accessibility enhancements, and a new Admin Panel.

## User Review Required
Please review the proposed architectural changes and feature additions below. Let me know if you approve this approach or if any adjustments are needed.

## Open Questions
- Do you have a preferred API key for Google Maps, or should I just construct a standard Google Maps search URL (e.g., `https://www.google.com/maps/search/?api=1&query=polling+station+near+lat,lng`) which doesn't require an API key?

## Proposed Changes

### 1. Configuration (`constants.js`)
- **[MODIFY]** Update `DID_YOU_KNOW` and `CHATBOT_RESPONSES`.
- **[NEW]** Add `TRANSLATIONS` object covering English, Hindi, Spanish, French, and Arabic.
- **[NEW]** Add `CHECKLIST_ITEMS` for the Readiness Checklist.

### 2. Markup (`index.html`)
- **[MODIFY]** Update `<head>` to match the exact required order of scripts and links.
- **[MODIFY]** Enhance the Navbar with a language selector, text size toggles (A-/A/A+), and the new "✅ Am I Ready?" tab.
- **[MODIFY]** Update the Home View to include 4 feature cards and the new "🔥 Trending Topics" section.
- **[MODIFY]** Update the Process Guide View to include "🔊 Read Aloud" / "⏹ Stop" buttons for each step.
- **[MODIFY]** Update the Timeline View to include a container for the Google Charts Gantt timeline.
- **[MODIFY]** Update the Quiz View to include a 30-second timer and a container for the Google Charts Bar chart in the results.
- **[NEW]** Create the "Am I Ready to Vote?" Checklist View.
- **[NEW]** Create the hidden Admin Panel View for viewing Firebase data.
- **[MODIFY]** Update the footer with the new text and a hidden link to the Admin Panel.

### 3. Styling (`styles.css`)
- **[MODIFY]** Add styles for the new Navbar controls, Checklist View, Admin Panel, and the newly integrated Google Charts.
- **[MODIFY]** Ensure text resizing scales smoothly.
- **[MODIFY]** Refine accessibility focusing on `aria-live` regions and high contrast.

### 4. Application Logic (`script.js`)
- **[MODIFY]** Rewrite the countdown timer to use `requestAnimationFrame`.
- **[NEW]** Implement the Translation system to update all visible text based on the selected language.
- **[NEW]** Implement Text Size toggles scaling the `<html>` font-size.
- **[MODIFY]** Expand Google Charts integration to render the Timeline (Gantt) and Quiz Results (Bar) charts alongside the existing Donut chart.
- **[MODIFY]** Enhance Firebase integration:
  - Write quiz scores to `/electiq/scores/`.
  - Read from `/electiq/queries/` to populate "🔥 Trending Topics" every 30 seconds.
- **[NEW]** Implement Firebase Analytics `logEvent` on view changes.
- **[NEW]** Implement Web Speech API (`speechSynthesis`) for the "Read Aloud" feature in the Process Guide.
- **[NEW]** Implement the Readiness Checklist using `localStorage` for state persistence.
- **[NEW]** Implement Geolocation API to find coordinates and open Google Maps for the "Find My Polling Station" feature.
- **[MODIFY]** Add a 30-second countdown timer to the Quiz logic with auto-advance.
- **[NEW]** Implement Admin Panel logic with PIN (`2024`), `sessionStorage`, and a 30-minute expiration timer.

### 5. Testing (`test.js`)
- **[MODIFY]** Update the 10 unit tests to validate the new features, including the checklist `localStorage` save state.

### 6. Documentation (`README.md`)
- **[NEW]** Write comprehensive project documentation explaining the features, architecture, and how to use the app.

## Verification Plan
1. **Automated Tests:** Verify all 10 console tests pass on page load.
2. **Manual Testing:** 
   - Verify translations and text resizing work across all views.
   - Verify Google Charts render correctly in Home, Timeline, and Quiz views.
   - Verify "Read Aloud" speaks the text.
   - Verify Geolocation prompts for permission and opens a valid Maps URL.
   - Verify Quiz timer auto-advances.
   - Verify Admin Panel correctly authenticates and fetches Firebase data.
