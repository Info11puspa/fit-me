# Fit-Me

Open outputs/Fit-Me-Final.html in a browser to run the app. The production catalog contains the approved exercises. Standalone Fit-Me HTML files in outputs are animation previews.

## Continue the review workflow

1. Create a standalone preview in outputs using an existing preview as a template. Check both figures, the motion, and the timing against an exercise reference.
2. Review the preview before approving it. Copy each approved preview into its own numbered folder under outputs/Fit-Me-Source as approved.html. Register it in exercises.json with a unique ID and the SHA-256 of the approved HTML. Keep existing IDs and hashes intact.
3. Run `node outputs/Fit-Me-Source/build.cjs` from the repository root. Open the rebuilt final app and test the exercise card and workout before committing.
4. Update the hosted tester site with the rebuilt final HTML when ready to share. The review worker and tester snapshot are in hosting. Private reviewer access, stored approvals, and Codex schedules belong to their hosting or Codex accounts. This repository contains the source files for continuing the workflow.

- Public tester: https://fit-me-exercise-test.turfyray2.chatgpt.site/?v=full-test-2
- Private review: https://fit-me-exercise-reviews.turfyray2.chatgpt.site
