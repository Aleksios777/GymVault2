# Fact check log
"Checked" means I compared the claim with what the source page showed. It is not a peer review, and I did not read every paper in full. Source notes hold links and my summaries, not copies of the articles.

## Sources
- [[S Mifflin 1990]]: Abstract (search excerpt)
- [[S Frankenfield 2005]]: Abstract (search excerpt)
- [[S FAO energy]]: Page fetched
- [[S Helms 2014]]: Fetched, first part of page
- [[S Iraki 2019]]: Fetched, first part of page
- [[S ISSN protein 2017]]: Abstract (search excerpt)
- [[S Morton 2018]]: Abstract (search excerpt)
- [[S Hall 3500 rule]]: Search excerpt
- [[S USDA FDC]]: Page fetched
- [[S Open Food Facts]]: Page fetched
- [[S Apple signing]]: Search excerpts. Expo: https://expo.dev/blog/apple-developer-program-explained-free-vs-paid
- [[S WebKit storage]]: Search excerpt
- [[S Nutrition MCP]]: Both pages fetched. Repo: https://github.com/akutishevsky/nutrition-mcp
- [[S Hermes fitness-nutrition]]: SKILL.md and body_calc.py fetched
- [[S USDA MCP server]]: Page fetched
- [[S Claude help skills]]: Search excerpt

## Tested
- Calculation tests: worked example, female BMR, under-18 block, low BMI block, BMR floor, food scaling, missing data, weight trend. All passed.
- Screen test in a headless browser with a stand-in USDA reply: profile, goal, search, add 200 g, totals, reload, backup export, bad backup rejected. Passed.
- Live database replies: see [[02 Food databases]].

## Built-in foods update (4 Dec 2026)
- Research by a Sonnet agent, app changes by an Opus agent, then re-tested.
- Calculation, food library and screen tests passed with the real list of 164 foods.
- Details and limits: [[08 Built-in foods]].

## Not verified or not tested
- Not tried on a real iPhone, nor as an installed Home Screen app, nor offline.
- Barcode screen not run end to end against the live service.
- Origin of the 1.2-1.9 activity multipliers.
- 7700 kcal/kg and 4/4/9 are rules of thumb.
- GitHub Pages steps.

## Limits of accuracy
Equations, labels, databases and weighing all have error. Weigh food in grams, and trust your multi-week trend over any formula.

## Meat and sweets update (4 Dec 2026)
- 227 foods. Calculation, food library and screen tests passed.
- Meat: USDA SR Legacy. The USDA demo key then hit its rate limit, so no USDA sweets were retrieved.
- Sweets: 10 home recipes (estimates) and 9 published shop values, not second-checked (the Nutella figures match the earlier Open Food Facts reply).
- Cheesecake is still missing.
