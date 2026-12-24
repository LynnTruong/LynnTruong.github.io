import pandas as pd

ads = pd.read_csv("ads_sample.csv")

# 1. Add up every day, one row per ad set
totals = ads.groupby("ad_set")[["spend", "clicks", "purchases", "revenue"]].sum()

# 2. Work out the ratios AFTER adding up, never before
totals["cost_per_click"] = totals["spend"] / totals["clicks"]
totals["cost_per_purchase"] = totals["spend"] / totals["purchases"]
totals["roas"] = totals["revenue"] / totals["spend"]

# 3. Cheapest clicks first
ratios = totals[["cost_per_click", "cost_per_purchase", "roas"]]
print(ratios.sort_values("cost_per_click").round(2))
