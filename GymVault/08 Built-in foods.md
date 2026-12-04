# 08 Built-in foods

File: `App/foods.js` (227 foods). Built on 2026-12-04 by `research/build_foods.py`.

| Category | Count | How the numbers were made |
|---|---|---|
| Basics | 59 | USDA FoodData Central, per 100 g |
| Meat | 57 | USDA FoodData Central (SR Legacy), per 100 g; processed products marked estimated |
| Sweets | 19 | 10 estimates (our recipe + USDA values); 9 shop products with published figures |
| Greek home | 23 | Estimates: our recipe + USDA ingredient values |
| Fast food | 69 | Chain's own published figures, per serving (Goody's 24, Everest 10, KFC 27, McDonald's 8) |

## Method
- Basics and Meat: values copied by script from `research/usda_verified.txt` and `research/usda_meat_sweets.txt` (fetched from the USDA API). Each food links to its USDA page (links built from the ID, not opened). Portion weights (1 egg = 50 g and so on) are typical, approximate values chosen by us, not measured data.
- Meat: weights are for boneless meat. Sausages, salami, ham and corned beef are US typical products; shop and Greek versions vary. Steak trim differs between cuts (0" or 1/8" outer fat), see the USDA page.
- Sweet recipes (in the Recipes list below): same method as Greek home. Baking powder, vanilla and salt are left out.
- Greek home: total of the ingredients divided by an assumed cooked weight. Ingredients, yields and portion sizes are our assumptions, not a published or tested recipe. Real kitchens differ, mostly in the amount of oil. Treat these as rough.
- Fast food: read with a web fetch tool that returns a summary of the page, not the raw page. A transcription slip is therefore possible; spot-check items you eat often against the link.
- Spot check by the main session: 7 Goody's items matched separate search results or a second fetch, 5 KFC rows and 1 Everest item matched a second fetch. The rest were not second-checked.
- Consistency check: a fast food item is left out if 4 x protein + 4 x carbs + 9 x fat differs from the published kcal by more than 12% and more than 25 kcal. Passing does not prove a figure is right.

## Shop sweets (published figures, not estimates)
- Everest items are per serving with the published weight. Manufacturer products are per 100 g.
- Read with a web fetch tool that returns a summary of the page, so a transcription slip is possible. Not second-checked. They pass the same energy check as fast food (12% or 25 kcal).
- Nutella figures come from Ferrero's international page, not a Greek one: compare with the jar label.
- Portions for Kri Kri (100 g) and ION (25 g) are our assumption. The Nutella (15 g) and cookie (12.9 g) portions are the published ones.
- The ION page also listed a second "Amigdalou" entry with identical figures; it was added once.
- Croissants (Everest butter and chocolate-hazelnut), Goody's churros and the KFC Kit Kat Donut are under Fast food.

- Donut with chocolate coating and filling (Everest): https://www.everest.gr/diatrofikes-plirofories/sunodeutika-kafe/donut-me-epikalupsi-kai-gemisi-sokolatas/
- Donut with strawberry coating and filling (Everest): https://www.everest.gr/diatrofikes-plirofories/sunodeutika-kafe/donut-me-epikalupsi-kai-gemisi-fraoulas/
- Chocolate cookie (Everest): https://www.everest.gr/diatrofikes-plirofories/sunodeutika-kafe/cookies-sokolata/
- Nutella hazelnut spread (Ferrero): https://www.nutella.com/int/en/products/nutella
- Kri Kri Heartmade ice cream, vanilla and cocoa: https://www.krikri.gr/pagoto/69/59/%CE%92%CE%B1%CE%BD%CE%AF%CE%BB%CE%B9%CE%B1___%CE%9A%CE%B1%CE%BA%CE%AC%CE%BF_3Lt
- ION Amygdalou milk chocolate with almonds: https://www.ion.gr/en/products
- ION milk chocolate with whole almonds: https://www.ion.gr/en/products
- ION Break milk chocolate with whole almonds: https://www.ion.gr/en/products
- Papadopoulou cookies with chocolate pieces: https://papadopoulou.gr/en/product/cookies-chocolate-pieces/

## Recipes
### Moussaka / Μουσακάς
- Ingredients: eggplant 800 g, raw potato 500 g, raw beef mince 80/20 500 g, onion 150 g, tomato 300 g, olive oil 120 g, whole milk 700 g, butter 60 g, wheat flour 70 g, raw egg 100 g, grated parmesan 60 g.
- Assumed cooked yield: 2600 g. Typical portion: 350 g = about 611 kcal.
- Per 100 g: 174 kcal, P 6.5, C 9.9, F 12.3.
- Note: Parmesan stands in for kefalotyri. Oil covers frying/brushing the vegetables.
### Pastitsio / Παστίτσιο
- Ingredients: cooked pasta 900 g, raw beef mince 80/20 500 g, onion 150 g, tomato 300 g, olive oil 40 g, whole milk 800 g, butter 80 g, wheat flour 80 g, raw egg 150 g, grated parmesan 80 g.
- Assumed cooked yield: 2650 g. Typical portion: 350 g = about 669 kcal.
- Per 100 g: 191 kcal, P 8.2, C 15.7, F 10.5.
- Note: Pasta weight is already boiled. Parmesan stands in for kefalotyri.
### Gemista (stuffed vegetables, no meat) / Γεμιστά
- Ingredients: tomato 1000 g, pepper 400 g, raw rice 200 g, onion 200 g, raw potato 400 g, olive oil 100 g.
- Assumed cooked yield: 1800 g. Typical portion: 400 g = about 503 kcal.
- Per 100 g: 126 kcal, P 2.0, C 17.0, F 5.8.
- Note: Meatless version with potatoes in the tray.
### Fasolada (bean soup) / Φασολάδα
- Ingredients: boiled white beans 700 g, carrot 150 g, celery 80 g, onion 150 g, tomato 300 g, olive oil 80 g.
- Assumed cooked yield: 2000 g. Typical portion: 400 g = about 373 kcal.
- Per 100 g: 93 kcal, P 3.7, C 10.9, F 4.2.
### Fakes (lentil soup) / Φακές
- Ingredients: boiled lentils 700 g, onion 120 g, carrot 100 g, tomato 200 g, olive oil 60 g.
- Assumed cooked yield: 1600 g. Typical portion: 400 g = about 367 kcal.
- Per 100 g: 92 kcal, P 4.2, C 10.6, F 4.0.
### Revithada (baked chickpeas) / Ρεβιθάδα
- Ingredients: boiled chickpeas 700 g, onion 200 g, lemon (no peel) 40 g, olive oil 80 g.
- Assumed cooked yield: 1200 g. Typical portion: 350 g = about 568 kcal.
- Per 100 g: 162 kcal, P 5.4, C 17.9, F 8.2.
### Gigantes plaki (baked giant beans) / Γίγαντες πλακί
- Ingredients: boiled white beans 800 g, tomato 400 g, onion 200 g, carrot 100 g, olive oil 100 g.
- Assumed cooked yield: 1400 g. Typical portion: 350 g = about 547 kcal.
- Per 100 g: 156 kcal, P 6.0, C 17.5, F 7.4.
- Note: USDA white beans stand in for gigantes beans.
### Fasolakia (green beans in oil) / Φασολάκια λαδερά
- Ingredients: raw green beans 800 g, raw potato 300 g, tomato 400 g, onion 150 g, olive oil 100 g.
- Assumed cooked yield: 1500 g. Typical portion: 350 g = about 349 kcal.
- Per 100 g: 100 kcal, P 1.7, C 9.2, F 6.9.
### Spanakorizo (spinach rice) / Σπανακόρυζο
- Ingredients: spinach 1000 g, raw rice 200 g, onion 150 g, olive oil 80 g, lemon (no peel) 40 g.
- Assumed cooked yield: 1300 g. Typical portion: 350 g = about 468 kcal.
- Per 100 g: 134 kcal, P 3.5, C 16.5, F 6.6.
### Spanakopita (homemade pastry) / Σπανακόπιτα (με σπιτικό φύλλο)
- Ingredients: spinach 1000 g, feta 300 g, raw egg 100 g, onion 150 g, wheat flour 350 g, olive oil 110 g.
- Assumed cooked yield: 1500 g. Typical portion: 200 g = about 463 kcal.
- Per 100 g: 232 kcal, P 8.1, C 22.0, F 12.8.
- Note: Pastry made at home from flour, water and oil. NOT valid for bakery pies with ready phyllo.
### Tiropita (homemade pastry) / Τυρόπιτα (με σπιτικό φύλλο)
- Ingredients: feta 400 g, raw egg 150 g, whole milk 150 g, wheat flour 350 g, olive oil 90 g.
- Assumed cooked yield: 1100 g. Typical portion: 180 g = about 562 kcal.
- Per 100 g: 312 kcal, P 10.6, C 26.4, F 18.1.
- Note: Pastry made at home. NOT valid for bakery pies with ready phyllo.
### Greek salad (horiatiki) / Χωριάτικη σαλάτα
- Ingredients: tomato 300 g, cucumber 200 g, pepper 60 g, onion 50 g, feta 100 g, olive oil 30 g.
- Assumed cooked yield: 740 g. Typical portion: 370 g = about 323 kcal.
- Per 100 g: 87 kcal, P 2.6, C 4.1, F 7.1.
- Note: Olives left out (no verified value): add them separately.
### Tzatziki / Τζατζίκι
- Ingredients: whole-milk Greek yogurt 500 g, cucumber 150 g, olive oil 30 g.
- Assumed cooked yield: 650 g. Typical portion: 60 g = about 71 kcal.
- Per 100 g: 119 kcal, P 7.1, C 3.9, F 8.5.
- Note: Garlic left out (very small amount).
### Fava (split pea puree) / Φάβα
- Ingredients: boiled split peas 700 g, onion 120 g, olive oil 60 g, lemon (no peel) 30 g.
- Assumed cooked yield: 800 g. Typical portion: 200 g = about 353 kcal.
- Per 100 g: 177 kcal, P 7.5, C 20.2, F 7.9.
### Pork souvlaki (meat only) / Καλαμάκι χοιρινό
- Ingredients: broiled pork loin 500 g, olive oil 15 g, lemon (no peel) 20 g.
- Assumed cooked yield: 520 g. Typical portion: 80 g = about 207 kcal.
- Per 100 g: 259 kcal, P 26.3, C 0.4, F 16.3.
- Note: Portion = one stick, about 80 g cooked.
### Chicken souvlaki (meat only) / Καλαμάκι κοτόπουλο
- Ingredients: roasted chicken breast 500 g, olive oil 20 g, lemon (no peel) 20 g.
- Assumed cooked yield: 520 g. Typical portion: 80 g = about 155 kcal.
- Per 100 g: 194 kcal, P 29.9, C 0.4, F 7.3.
- Note: Portion = one stick, about 80 g cooked.
### Pita with pork souvlaki / Πίτα με χοιρινό καλαμάκι
- Ingredients: white pita 70 g, broiled pork loin 80 g, tzatziki (counted as whole Greek yogurt) 30 g, tomato 40 g, onion 15 g, raw potato 50 g, olive oil 13 g.
- Assumed cooked yield: 270 g. Typical portion: 270 g = about 582 kcal.
- Per 100 g: 216 kcal, P 12.0, C 19.2, F 9.9.
- Note: One wrap. Oil = pita on the grill plus frying the potatoes. Tzatziki approximated by yogurt.
### Pita with chicken souvlaki / Πίτα με κοτόπουλο καλαμάκι
- Ingredients: white pita 70 g, roasted chicken breast 80 g, tzatziki (counted as whole Greek yogurt) 30 g, tomato 40 g, onion 15 g, raw potato 50 g, olive oil 13 g.
- Assumed cooked yield: 270 g. Typical portion: 270 g = about 520 kcal.
- Per 100 g: 193 kcal, P 13.1, C 19.2, F 6.8.
- Note: One wrap, same assumptions as the pork one.
### Bifteki (Greek beef burger) / Μπιφτέκι
- Ingredients: raw beef mince 80/20 500 g, onion 100 g, white bread 60 g, raw egg 50 g, olive oil 20 g.
- Assumed cooked yield: 580 g. Typical portion: 150 g = about 444 kcal.
- Per 100 g: 296 kcal, P 17.0, C 6.8, F 21.9.
### Soutzoukakia in tomato sauce / Σουτζουκάκια
- Ingredients: raw beef mince 80/20 500 g, white bread 80 g, raw egg 50 g, onion 100 g, tomato 500 g, olive oil 60 g.
- Assumed cooked yield: 1050 g. Typical portion: 300 g = about 633 kcal.
- Per 100 g: 211 kcal, P 10.0, C 6.5, F 16.0.
- Note: Sauce included, no rice.
### Chicken with potatoes (oven) / Κοτόπουλο με πατάτες
- Ingredients: raw chicken thigh with skin 1000 g, raw potato 1000 g, olive oil 80 g, lemon (no peel) 60 g.
- Assumed cooked yield: 1600 g. Typical portion: 400 g = about 926 kcal.
- Per 100 g: 232 kcal, P 11.6, C 11.4, F 15.4.
- Note: Weights are boneless meat with skin; bones not counted.
### Avgolemono chicken soup / Κοτόσουπα αυγολέμονο
- Ingredients: roasted chicken breast 350 g, raw rice 120 g, raw egg 100 g, lemon (no peel) 80 g, carrot 100 g, onion 100 g, olive oil 20 g.
- Assumed cooked yield: 2000 g. Typical portion: 400 g = about 288 kcal.
- Per 100 g: 72 kcal, P 6.6, C 6.2, F 2.2.
### Yogurt with honey and walnuts / Γιαούρτι με μέλι και καρύδια
- Ingredients: whole-milk Greek yogurt 200 g, honey 21 g, walnuts 20 g.
- Assumed cooked yield: 241 g. Typical portion: 241 g = about 389 kcal.
- Per 100 g: 161 kcal, P 8.8, C 11.6, F 9.6.
- Note: No cooking, yield is the sum of the ingredients.
### Crepe, plain (home recipe) / Κρέπα σκέτη (σπιτική)
- Ingredients: wheat flour 125 g, whole milk 250 g, raw egg 100 g, butter 20 g.
- Assumed cooked yield: 400 g. Portion: 60 g = about 134 kcal.
- Per 100 g: 224 kcal, P 8.4, C 27.0, F 8.8.
### Crepe with sugar (home recipe) / Κρέπα με ζάχαρη
- Ingredients: wheat flour 37.5 g, whole milk 75 g, raw egg 30 g, butter 6 g, sugar 15 g.
- Assumed cooked yield: 135 g. Portion: 135 g = about 326 kcal.
- Per 100 g: 242 kcal, P 7.4, C 35.1, F 7.8.
### Crepe with honey and walnuts (home recipe) / Κρέπα με μέλι και καρύδια
- Ingredients: wheat flour 37.5 g, whole milk 75 g, raw egg 30 g, butter 6 g, honey 30 g, walnuts 20 g.
- Assumed cooked yield: 170 g. Portion: 170 g = about 490 kcal.
- Per 100 g: 288 kcal, P 7.8, C 35.2, F 13.9.
### Crepe with banana and honey (home recipe) / Κρέπα με μπανάνα και μέλι
- Ingredients: wheat flour 37.5 g, whole milk 75 g, raw egg 30 g, butter 6 g, banana 100 g, honey 20 g.
- Assumed cooked yield: 240 g. Portion: 240 g = about 418 kcal.
- Per 100 g: 174 kcal, P 4.7, C 29.9, F 4.5.
### Crepe with strawberries and sugar (home recipe) / Κρέπα με φράουλες και ζάχαρη
- Ingredients: wheat flour 37.5 g, whole milk 75 g, raw egg 30 g, butter 6 g, strawberries 100 g, sugar 10 g.
- Assumed cooked yield: 230 g. Portion: 230 g = about 339 kcal.
- Per 100 g: 147 kcal, P 4.7, C 21.8, F 4.7.
### Crepe with peanut butter and banana (home recipe) / Κρέπα με φυστικοβούτυρο και μπανάνα
- Ingredients: wheat flour 37.5 g, whole milk 75 g, raw egg 30 g, butter 6 g, smooth peanut butter 30 g, banana 100 g.
- Assumed cooked yield: 250 g. Portion: 250 g = about 536 kcal.
- Per 100 g: 215 kcal, P 7.1, C 24.8, F 10.5.
### Pancakes, plain (home recipe) / Pancakes σκέτα (σπιτικά)
- Ingredients: wheat flour 190 g, whole milk 300 g, raw egg 50 g, butter 30 g, sugar 25 g.
- Assumed cooked yield: 500 g. Portion: 120 g = about 302 kcal.
- Per 100 g: 252 kcal, P 7.1, C 36.9, F 8.1.
### Pancakes with honey (home recipe) / Pancakes με μέλι
- Ingredients: wheat flour 190 g, whole milk 300 g, raw egg 50 g, butter 30 g, sugar 25 g, honey 105 g.
- Assumed cooked yield: 605 g. Portion: 145 g = about 378 kcal.
- Per 100 g: 261 kcal, P 5.9, C 44.8, F 6.7.
### Waffle, plain (home recipe) / Βάφλα σκέτη (σπιτική)
- Ingredients: wheat flour 250 g, whole milk 350 g, raw egg 100 g, butter 100 g, sugar 30 g.
- Assumed cooked yield: 700 g. Portion: 100 g = about 300 kcal.
- Per 100 g: 300 kcal, P 7.2, C 34.0, F 14.9.
### Rice pudding (rizogalo, home recipe) / Ρυζόγαλο (σπιτικό)
- Ingredients: whole milk 1000 g, raw rice 100 g, sugar 100 g.
- Assumed cooked yield: 900 g. Portion: 200 g = about 303 kcal.
- Per 100 g: 151 kcal, P 4.3, C 25.3, F 3.7.

## Fast food sources
- KFC (all KFC items): https://www.kfc.gr/media/kfcgr_allergens_nutritions.pdf (list headed "version 09/2026" in search results). No serving weights are stored for KFC.
- Goody's - Ham Classic burger: https://www.goodys.com/diatrofikes-plirofories/burgers/ham/classic/
- Goody's - Ham Extreme burger: https://www.goodys.com/diatrofikes-plirofories/burgers/ham/extreme/
- Goody's - Cheese Classic burger: https://www.goodys.com/diatrofikes-plirofories/burgers/cheese/classic/
- Goody's - Cheese Extreme burger: https://www.goodys.com/diatrofikes-plirofories/burgers/cheese/extreme/
- Goody's - Green Classic burger: https://www.goodys.com/diatrofikes-plirofories/burgers/green/classic/
- Goody's - Green Extreme burger: https://www.goodys.com/diatrofikes-plirofories/burgers/green/extreme/
- Goody's - Golden Classic burger: https://www.goodys.com/diatrofikes-plirofories/burgers/golden/classic/
- Goody's - Golden Extreme burger: https://www.goodys.com/diatrofikes-plirofories/burgers/golden/extreme/
- Goody's - Cheddar Bacon Classic burger: https://www.goodys.com/diatrofikes-plirofories/burgers/cheddar-bacon/classic/
- Goody's - Cheddar Bacon Extreme burger: https://www.goodys.com/diatrofikes-plirofories/burgers/cheddar-bacon/extreme/
- Goody's - Texas BBQ Classic burger: https://www.goodys.com/diatrofikes-plirofories/burgers/texas-bbq/classic/
- Goody's - Texas BBQ Extreme burger: https://www.goodys.com/diatrofikes-plirofories/burgers/texas-bbq/extreme/
- Goody's - Chili Classic burger: https://www.goodys.com/diatrofikes-plirofories/burgers/chili/classic/
- Goody's - Chili Extreme burger: https://www.goodys.com/diatrofikes-plirofories/burgers/chili/extreme/
- Goody's - Veggie Classic burger: https://www.goodys.com/diatrofikes-plirofories/burgers/veggie/classic/
- Goody's - Vurger Classic burger: https://www.goodys.com/diatrofikes-plirofories/burgers/vurger/classic/
- Goody's - Chicken bites with sauce and fries: https://www.goodys.com/diatrofikes-plirofories/signatures/kotompoukies/
- Goody's - Chicken Nuggets (190 g serving, listed under 8 pcs): https://www.goodys.com/diatrofikes-plirofories/appetizers/chicken-nuggets/8-temahia/
- Goody's - Goody's Club sandwich: https://www.goodys.com/diatrofikes-plirofories/club-sandwiches/goodys-club/
- Goody's - Goody's Club with turkey: https://www.goodys.com/diatrofikes-plirofories/club-sandwiches/goodys-club-me-galopoula/
- Goody's - Fries Normal: https://www.goodys.com/diatrofikes-plirofories/fries/tiganites-patates/normal/
- Goody's - Chicken Caesar salad Medium: https://www.goodys.com/diatrofikes-plirofories/salads/caesars/medium/
- Goody's - Junior chicken meal: https://www.goodys.com/diatrofikes-plirofories/junior/junior-kotopoulo/
- Goody's - Churros (12 pcs with Nutella): https://www.goodys.com/diatrofikes-plirofories/dessert/churros/
- Everest - Chicken bites with fries: https://www.everest.gr/diatrofikes-plirofories/specials/kotompoukies-me-patates/
- Everest - Fries portion: https://www.everest.gr/diatrofikes-plirofories/specials/merida-patates/
- Everest - Butter croissant: https://www.everest.gr/diatrofikes-plirofories/sunodeutika-kafe/galkrouasan-vouturou/
- Everest - Chocolate-hazelnut croissant: https://www.everest.gr/diatrofikes-plirofories/sunodeutika-kafe/galkrouasan-sok-foun/
- Everest - Focaccia Chicken deli: https://www.everest.gr/diatrofikes-plirofories/krua-sw-tortillas/focaccia-chicken-deli/
- Everest - Focaccia Salami: https://www.everest.gr/diatrofikes-plirofories/krua-sw-tortillas/focaccia-salami/
- Everest - Smoked Turkey - Milner sandwich: https://www.everest.gr/diatrofikes-plirofories/krua-sw-tortillas/smoked-turkey-milner/
- Everest - Turkey and manouri sandwich: https://www.everest.gr/diatrofikes-plirofories/krua-sw-tortillas/prozumenio-psomi-me-kapnisti-galopoula-kai-manouri/
- Everest - Koulouri with Philadelphia and turkey: https://www.everest.gr/diatrofikes-plirofories/krua-sw-tortillas/koulouri-galopoula-philadelphia/
- Everest - Chicken Pasta Salad: https://www.everest.gr/diatrofikes-plirofories/salads/chicken-pasta-salad/
- McDonald's - Cheeseburger: https://mcdonalds.gr/product/cheeseburger/
- McDonald's - McChicken: https://mcdonalds.gr/product/mcchicken/
- McDonald's - Chicken Burger: https://mcdonalds.gr/product/chicken-burger/
- McDonald's - Single Big Tasty: https://mcdonalds.gr/en/product/singlebigtasty/
- McDonald's - Double Big Tasty: https://mcdonalds.gr/product/doublebigtasty/
- McDonald's - Chicken McNuggets, 20 pcs: https://mcdonalds.gr/en/product/chicken-mcnuggets-20pcs/
- McDonald's - Fries (150 g portion): https://mcdonalds.gr/en/product/large-fries/
- McDonald's - McMuffin Bacon & Egg: https://mcdonalds.gr/en/product/mcmuffin-bacon-egg/

## Left out because the published numbers do not add up
- Everest "Chicken Caesar sandwich": published 631 kcal, P 27, C 9.7, F 30; macros give about 417 kcal. https://www.everest.gr/diatrofikes-plirofories/krua-sw-tortillas/chicken-caesars-sandwich/
- KFC "Twister Caesar's": published 585 kcal, P 26.29, C 47.58, F 20.2; macros give about 477 kcal. https://www.kfc.gr/media/kfcgr_allergens_nutritions.pdf
- KFC "Nuggets Caesar's Salad": published 682 kcal, P 35.68, C 26.06, F 25.93; macros give about 480 kcal. https://www.kfc.gr/media/kfcgr_allergens_nutritions.pdf

## Doubtful but included
- Goody's "Chicken Nuggets": the page lists 8 and 12 pieces but shows one set of figures (190 g). We assume it is the 8-piece.
- Goody's chicken bites: the page title says "Κοτομπουκιές με σως και πατάτες" but the heading says "Φιλετίνια Κοτόπουλου".
- Goody's fries: figures assumed to be the Normal size (145 g); Maxi has none.
- Goody's burgers also come in a "Μικρές Φάρμες" version, which had no figures.
- KFC chicken on the bone: the PDF does not say whether weight and values exclude bone.

## Missing
- McDonald's: only 8 items. mcdonalds.gr refused the fetch tool, so these come from web search extracts of its product pages, some of them more than a year old. Big Mac and others are missing. Check against the current menu.
- Pizza Fan: the product information page refused the fetch.
- Domino's Greece: the page read had no nutrition figures, only a link to an allergen PDF.
- Gregory's: the page and its allergen PDF have no calories or macros.
- Everest pies (tiropita, spanakopita, bougatsa): the product pages read or listed showed no figures.
- Goody's Extreme Caesar's Club: the page had no values. Goody's share boxes, pasta and other items were not checked.
- Two Goody's addresses ending "classic-/" failed; the "classic/" addresses worked.
- Many other Goody's, Everest and KFC products exist and were not added.
- Home dishes with ready-made phyllo, gyros meat, olives, tahini and similar: no verified ingredient values (a USDA lookup for phyllo was refused).

## Sweets: still missing
No official figures were retrieved for these, so they were not added (web call limit for this pass: 25):
- Cheesecake, tiramisu, brownies, cakes, baklava and other Greek sweets, chocolate crepes. Home-recipe crepes, waffles, pancakes and rice pudding are included, without a chocolate version.
- A generic plain croissant (only Everest's own croissants are included).
- Plain milk or dark chocolate bars, other ice cream brands and flavours, Merenda.
- Goody's ice creams (Häagen-Dazs, including Strawberry Cheesecake, and ice bars): the dessert list showed no figures, and the two nutrition addresses tried (built from the churros pattern) showed only churros. Ben & Jerry's Chocolate Fudge Brownie appeared in a search and was not opened.
- Everest Dubai Choco: its product page had no figures. Red Velvet, melomakarono, kourabies and the Christmas praline biscuit were not checked.

## Meat: still missing
The USDA API rate limit (HTTP 429) was reached on 2026-12-04 after 5 successful searches, so these were not retrieved and not added:
- Chicken thigh (cooked), drumstick, wings, skin-on breast, fried chicken.
- Turkey breast, lamb cuts (chops, leg, shoulder), cooked pork belly, gyros meat.

## Limits
- Chains change recipes and sizes. Values are a snapshot of 2026-12-04.
- Drinks, sauces and add-ons are not included unless the item name says so.
