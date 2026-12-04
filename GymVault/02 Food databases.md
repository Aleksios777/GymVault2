# Food databases

## USDA FoodData Central (main, basic foods)
- Public domain (CC0). Free key. 1,000 requests per hour with a key. See [[S USDA FDC]].
- `DEMO_KEY`: 30 per hour, 50 per day.
- The app searches **Foundation** and **SR Legacy** only. SR Legacy's final release was April 2018.
- US foods, English names. Check raw vs cooked.

## Open Food Facts (barcodes)
- Crowd-sourced, ODbL licence, **no accuracy guarantee**. See [[S Open Food Facts]].
- Compare every scanned product with its label.

## Your own labels (Greek products and recipes)
Use "Type from a label". For a packaged product in front of you, the label is the first thing to trust. Saved foods work offline.
I did not research Greek food composition tables.

## Live test (4 Dec 2026, from your PC's in-app browser)
- USDA search returned status 200, including a cross-site request, so a web page can call it.
- FDC 171477, chicken breast, meat only, roasted, per 100 g: 165 kcal, protein 31 g, fat 3.57 g, carbs 0 g.
- Open Food Facts barcode 3017620422003 (Nutella), per 100 g: 539 kcal, protein 6.3 g, carbs 57.5 g, fat 30.9 g.
- Some Foundation foods store energy under different codes, and one had slightly negative carbs. The app handles both.
