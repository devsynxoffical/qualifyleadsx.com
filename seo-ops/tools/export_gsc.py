#!/usr/bin/env python3
"""Turns saved Search Console JSON responses into the CSV files in seo-ops/data.
Usage: export_gsc.py <dimension-file.json> <out.csv>   (dimensions are read from the file)"""
import csv, json, sys
d = json.load(open(sys.argv[1]))
dims = d["dimensions"]
with open(sys.argv[2], "w", newline="") as f:
    w = csv.writer(f)
    w.writerow(dims + ["clicks", "impressions", "ctr", "position", "start", "end"])
    for r in sorted(d["rows"], key=lambda r: (-r["clicks"], -r["impressions"])):
        w.writerow(r["keys"] + [r["clicks"], r["impressions"], r["ctr"], r["position"], d["startDate"], d["endDate"]])
print(sys.argv[2], len(d["rows"]), "rows", "(more rows exist in Search Console)" if d.get("hasMore") else "")
