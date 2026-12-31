# Browser verification

1. Open the app and verify an empty register.
2. Load sample data. Check four vehicles, six records, two expired and two due soon.
3. Add a new document, reload the page, and verify it persists.
4. Edit its expiry and verify status updates.
5. Filter by city and status; ensure counts are correct and CSV includes filtered rows.
6. Back up JSON, delete a document, restore the backup and verify the record returns.
7. Try restoring malformed JSON; existing records must remain unchanged.
8. Check keyboard navigation, narrow-screen horizontal table scrolling and visible focus.
9. Clear browser data only after exporting a backup.

Tests use synthetic records only. Core tests run with Node.js 22+.
