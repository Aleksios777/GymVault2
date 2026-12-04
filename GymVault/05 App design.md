# App design
Three tabs:
- **Today:** calories left, bars for calories, protein, carbs, fat; food list; morning weight and trend.
- **Add food:** calories left on top; one search box (English or Greek) over built-in and your own foods; filters for recent, basics, Greek home, fast food by chain, my foods. Tap a food, pick portion, grams or servings, then Add. It counts at once, with Undo. USDA search, barcode and label entry are under "Not in the list?".
- **Me:** sex, age, height, weight, activity, loss speed, surplus; shows maintenance, deficit and surplus together; tap one. USDA key and backup.

Rules:
- Never invent a missing macro: incomplete database items are hidden.
- If only calories are missing, they are calculated 4/4/9 and marked "estimated".
- Impossible values are rejected.
- Data stays on the phone. Only search words and barcodes are sent to the databases (with your USDA key for USDA).

## Files in App
`index.html` screens, `app.js` behaviour, `calc.js` formulas, `foods.js` built-in foods, `foodlib.js` search and checks, `sw.js` offline, `manifest.webmanifest` and icons.
