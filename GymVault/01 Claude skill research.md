# Claude skill for calorie tracking

## Skill, connector, app
- A **skill** is a folder of instructions (`SKILL.md`, maybe scripts) that Claude follows.
- A **connector (MCP server)** gives Claude tools, such as saving a meal or searching a database.
- Your **iPhone app** uses neither. It calls the food databases itself.

## Candidates
| Option | Type | Good | Watch out |
|---|---|---|---|
| [[S Nutrition MCP]] | Connector | Meal log, goals, weight, USDA + barcode lookup, free, MIT, export | Your data is stored on one individual developer's service (EU). May estimate values when no database match |
| [[S Hermes fitness-nutrition]] | Skill | USDA lookup, offline calculators, MIT | Written for Hermes Agent. Protein set as % of calories, not body weight. Needs network access to USDA |
| [[S USDA MCP server]] | Connector | USDA search only | 1 GitHub star, little track record |
| metri, Vivara (Claude plugin directory) | Plugins | Meal logging | Seen in directory listings only. Not reviewed |

## Verdict (my judgement, not a ranking from any authority)
- **To log food by chatting:** try Nutrition MCP. Its site says to add it from the Claude connector directory, or as a custom connector with `https://nutrition-mcp.com/mcp`. My directory search did not return it, so you may need the custom route.
- **As a pure skill:** Hermes fitness-nutrition is the most complete one I read, but I would not use its macro split.
- Its log is **separate** from your app's log. Pick one place to log, or numbers will drift.
- I did not install or run any of these. This is based on their public pages.

## Adding a custom skill to Claude
Customize > Skills > "+" > Create skill > Upload a skill, with a ZIP of the skill folder. See [[S Claude help skills]].
