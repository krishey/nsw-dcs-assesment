# nsw-dcs-assesment
Answers to task 2

The embedded Google Map runs in a cross-origin iframe, which Cypress cannot access for security reasons.
My test strategy validates parent-application outcomes (map load, visible pins, API calls) rather than internal Google Map DOM, aligning with best practice and browser security standards.
