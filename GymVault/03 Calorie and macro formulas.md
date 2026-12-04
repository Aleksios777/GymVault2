# Formulas the app uses
Code: `App/calc.js`.

## 1. BMR (Mifflin-St Jeor)
- Men: `10 x kg + 6.25 x cm - 5 x age + 5`
- Women: `10 x kg + 6.25 x cm - 5 x age - 161`

Sources: [[S Mifflin 1990]], [[S Frankenfield 2005]]. It is still an estimate and can be well off for one person.

## 2. Maintenance = BMR x activity
Multipliers 1.2, 1.375, 1.55, 1.725, 1.9 are the common calculator convention. **I did not verify their origin.**
FAO/WHO/UNU uses different bands: 1.40-1.69, 1.70-1.99, 2.00-2.40 ([[S FAO energy]]). So 1.2 or 1.375 may underestimate you. Use the correction below.

## 3. Deficit (lose fat)
- Target loss 0.5-1% of body weight per week ([[S Helms 2014]]). Default 0.5%.
- Daily deficit = `kg x rate x 7700 / 7`. 7700 kcal per kg is a rough rule that is known to mispredict over time ([[S Hall 3500 rule]]). It only sets the starting point.

## 4. Surplus (build muscle)
- +10% by default. Paper: about 10-20% for novice and intermediate, 5-10% for advanced ([[S Iraki 2019]]).
- Aim to gain 0.25-0.5% of body weight per week.

## 5. Macros
| Goal | Protein g/kg | Fat | Carbs |
|---|---|---|---|
| Deficit | 2.0 | 25% of kcal, at least 0.5 g/kg | the rest |
| Maintenance | 1.6 | same | the rest |
| Surplus | 1.8 | same | the rest |

- [[S ISSN protein 2017]]: 1.4-2.0 g/kg for most people who train.
- [[S Morton 2018]]: gains in lean mass levelled off around 1.6 g/kg (average).
- [[S Iraki 2019]]: 1.6-2.2 g/kg off-season; fat 0.5-1.5 g/kg.
- [[S Helms 2014]]: cutting, 2.3-3.1 g per kg of **lean** mass; fat 15-30% of calories. Very lean lifters may want more than the app's 2.0.
- Calories per gram: protein 4, carbs 4, fat 9 (standard Atwater factors, not re-checked here).

## My own safety and design choices (not from a paper)
- Adults only (18+).
- No deficit if BMI is under 18.5.
- Deficit target never below BMR.
- If BMI is over 30, protein and fat use the weight at BMI 25. BMI misreads very muscular people.

## 6. Correct with real data (most important)
1. Weigh in each morning, same conditions, at least 3 times a week.
2. Compare weekly averages over 2-3 weeks.
3. Off target? Change "maintenance correction" by 100-150 kcal (my suggested step).
4. Update your weight on the Me tab every few weeks.

## Worked example (not you)
Male, 25, 180 cm, 80 kg, factor 1.55: BMR 1805, maintenance 2798.

| Goal | kcal | Protein | Carbs | Fat |
|---|---|---|---|---|
| Deficit 0.5%/week | 2358 | 160 | 283 | 65 |
| Maintenance | 2798 | 128 | 396 | 78 |
| Surplus 10% | 3078 | 144 | 434 | 85 |
