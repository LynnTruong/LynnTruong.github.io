"""Creates ads_sample.csv: SIMULATED ad data for the 'cheap clicks' story.
No client or platform data is used. The pattern is built in on purpose."""
import csv
import random
from datetime import date, timedelta

random.seed(7)

# ad set: (daily spend, cost per 1,000 views, click rate, buy rate, order value)
ad_sets = {
    "Giveaway video":    (60, 4.0, 0.030, 0.006, 42),
    "Trend reel":        (55, 4.5, 0.024, 0.010, 45),
    "Product carousel":  (50, 7.0, 0.014, 0.034, 58),
    "Customer review":   (45, 7.5, 0.013, 0.042, 60),
    "Cart reminder":     (30, 11.0, 0.016, 0.070, 62),
}

with open("ads_sample.csv", "w", newline="") as f:
    out = csv.writer(f)
    out.writerow(["date", "ad_set", "spend", "impressions", "clicks", "purchases", "revenue"])
    for day in range(28):
        for name, (spend, cpm, ctr, cvr, order) in ad_sets.items():
            cost = round(spend * random.uniform(0.9, 1.1), 2)
            views = int(cost / (cpm * random.uniform(0.9, 1.1)) * 1000)
            clicks = sum(random.random() < ctr for _ in range(views))
            buys = sum(random.random() < cvr for _ in range(clicks))
            revenue = round(sum(order * random.uniform(0.8, 1.2) for _ in range(buys)), 2)
            out.writerow([date(2026, 11, 2) + timedelta(day), name, cost, views, clicks, buys, revenue])
