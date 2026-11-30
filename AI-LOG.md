# AI Usage Log

## Week 3 — Playwright MCP Exploration & Test Generation

- **Task:** Used Playwright MCP in VS Code Agent mode to explore `https://practicesoftwaretesting.com/`, generate test scenarios, create `tests/ai-cart.spec.ts`, and refactor the test on branch `week3-ai-maina` in Dennis's repository (`MwachiraD/qa-bootcamp-week2-Dennis`).
- **What the AI surfaced that I hadn't considered:** While exploring search results for `"Pliers"`, the agent identified that **Long Nose Pliers** is marked **Out of stock** with a disabled add-to-cart state, surfacing a concrete out-of-stock edge case directly from live DOM inspection.
- **Manual verification performed:** Inspected the live browser instance controlled by Playwright MCP after the agent added *Combination Pliers* (`$14.15`, Qty `1`) to verify the cart contents and total independently before trusting the agent's report.
- **What the AI got wrong / what I fixed:**
  1. **Strict mode violation:** The agent initially wrote `cartTable.getByText('Total', { exact: true })`, which failed because `"Total"` matched both the `<th>` column header and the `<strong>` footer total label.
  2. **Hardcoded price & brittle locators:** The agent hardcoded `'$14.15'` with `.toHaveCount(3)`, used raw CSS/tag selectors (`a[href="/checkout"]`, `strong`), omitted the add-to-cart toast alert check, and added an unnecessary `test.setTimeout(60_000)`. I refactored the test to capture the unit price dynamically from the product page, scope assertions by table row, verify the `"Product added to shopping cart"` alert, and use semantic `getByRole` locators.