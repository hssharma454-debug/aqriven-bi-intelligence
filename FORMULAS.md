# Financial formulas (v0.1)

All amounts are integer minor units (paise/cents). One currency per business.

- Gross sales = sum(qty x unit price - line discount)
- Net revenue = Gross sales - refunds (tax collected is excluded)
- COGS = sum(qty x unit_cost_at_sale), cost frozen when the sale is saved
- Gross profit = Net revenue - COGS
- Operating expenses = expenses excluding inventory purchases
- Net profit = Gross profit - Operating expenses
- Margin % = profit / net revenue (null when revenue is 0)
- Average order value = Net revenue / number of sales
- Change % = (current - previous) / |previous| (null when previous is 0)

Inventory purchases are stock movements, not expenses. Their cost reaches the
P&L only through COGS, so it is never counted twice.

Known limitation: refunds do not yet reverse COGS or restock items.
