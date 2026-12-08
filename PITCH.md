# MarkMirror pitch notes

**One-liner:** Result portals show marks. MarkMirror shows what the marks *mean* and what to do next.

**Problem:** Students get a PDF of numbers; teachers get spreadsheets. Nobody sees ranks, trends, weak subjects or
which papers were a few marks from a better grade.

**Solution:** A single dashboard that serves both sides:
- Students: rank, percentile, trend, strengths, what-if SGPA, re-evaluation hints.
- Teachers/HoDs: pass %, difficulty index, at-risk list, section comparison, CSV import.

## Two roles, one platform
- **Students** sign in with their hall ticket and see only their own data.
- **Faculty** sign in to see the whole class, manage re-evaluation requests and import data.
Demo accounts are in `README.md`; the login screen has one-click "Fill" buttons.

## 3-minute demo script (click "Demo mode" to auto-run it)
0. Sign in as a student (see own result only), log out, then sign in as faculty.
1. Overview: "100 students, 86% pass, 14 with backlogs, in one screen."
2. Lookup the topper, then a student with a backlog: rank, class-average chart, insights.
3. What-if: drag Mathematics up; show SGPA and rank change. Set target SGPA 9.0.
4. Re-evaluation: borderline subjects flagged, fee ₹300 each, request tracker.
5. Insights + Difficulty: toughest subject, at-risk students.
6. Import a CSV live: the whole dashboard recalculates.

## Likely judge questions
- **Is the data real?** Simulated for the demo; CSV import accepts real data.
- **Is "Smart Insights" AI?** No, it is transparent rule-based analysis (easy to explain and trust). ML is future scope.
- **Is login secure?** It's a client-side demo of role-based access; production would enforce roles on the server (sessions/JWT, hashed passwords, database).
- **Does it need internet?** No: no external libraries, charts are hand-built SVG.

## Future scope
Login with roles, database (MongoDB/SQLite), PDF/Excel result ingestion, parent alerts by email/SMS,
ML-based risk prediction, multi-semester CGPA planner.
