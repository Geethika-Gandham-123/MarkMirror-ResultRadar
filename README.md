# MarkMirror · ResultRadar Rush

Student result analytics dashboard: look up results, compare students, predict SGPA, track re-evaluations and
analyse a whole class. Runs fully in the browser (no internet needed) and can also be served with Express.

## Run with VS Code Live Server (no terminal commands)
1. Extract the ZIP folder.
2. Open the **markmirror** folder in VS Code (`File → Open Folder`).
3. If prompted, install the recommended **Live Server** extension (Ritwick Dey).
4. In the VS Code Explorer, right-click **index.html**.
5. Select **Open with Live Server**.
6. Your browser opens the website automatically. Keep VS Code open while using it.

You do **not** need to run `npm install`, `npm start`, or type a command each time. The complete website UI and application logic are contained in `index.html`, so Live Server can serve it as a static website.

To reopen later: open the same `markmirror` folder in VS Code, right-click `index.html`, and choose **Open with Live Server**. If Live Server is already running, use the **Go Live** button in the VS Code status bar.

## Optional Node.js server
For the optional Express API/server version only: `npm install`, then `npm start`, and open http://localhost:3000.

## Login (Student & Faculty)

The login screen provides separate **Student Login** and **Faculty Login** tabs. Choose the correct role before entering credentials. The interface automatically shows the pages and actions permitted for that role.
| Role | How to sign in (demo) | What they can access |
|---|---|---|
| Student | Hall ticket + password `pass@` + last 3 characters of the hall ticket (e.g. `22CSE165` / `pass@165`) | Own result, rank, insights, what-if predictor, own re-evaluation requests, class overview totals, top-10 leaderboard. Cannot see other students' marks, hall tickets or the faculty tools. |
| Faculty | `faculty` / `faculty123` or `hod` / `hod123` | Everything: search any student, compare, insights, at-risk list, section analysis, approve/advance re-evaluation requests, CSV import/export, demo mode. |

The login screen has a "Fill" button for each demo account. 5 wrong attempts lock sign-in for 15 seconds.

> **Security note:** access control here is enforced in the browser, which is fine for a demo but can be bypassed
> by a technical user. For real use, move login and data checks to the Express server (sessions/JWT, hashed passwords, a database).

## Features
| Area | What it does |
|---|---|
| Overview | 8 KPI cards, SGPA histogram, grade distribution, pass/fail donut |
| Result Lookup | Search by hall ticket **or name**, autocomplete, SGPA/CGPA/rank/percentile, grades, vs-class-average chart, SGPA trend, personal insights, print/PDF marksheet, copy summary |
| Compare Students | Side-by-side table with winners highlighted + chart |
| What-if Predictor | Sliders for marks → live SGPA, CGPA, rank; "target SGPA" calculator |
| Leaderboard | Section filter, top 10/25/all, CSV export, click-through to result |
| Smart Insights | Rule-based findings, at-risk students, biggest movers, subject toppers |
| Subject Difficulty | Difficulty score (avg marks + failure rate), grade heatmap |
| Section Comparison | Average SGPA and pass % per section |
| Re-evaluation | ₹300/subject fee, borderline-mark hints, request IDs, status tracker (saved in localStorage) |
| Import / Export | Upload your own marks CSV, sample template, export all results |
| Extras | Dark mode, guided Demo mode, `/` shortcut, responsive layout |

## Grading rules (same as `database.js`)
O ≥ 90 (10) · A+ ≥ 80 (9) · A ≥ 70 (8) · B ≥ 60 (7) · C ≥ 50 (6) · P ≥ 40 (5) · F < 40 (0).
SGPA = Σ(credits × grade point) / Σ credits. A student passes when no subject is F.

## CSV import format
```
Hall Ticket,Name,Section,Maths (4),Physics (3),Chemistry (3)
23CSE201,Asha Verma,Section A,82,74,91
```
Credits go in brackets after the subject name (default 3). Section is optional.

## Note
Demo data is simulated (seeded random, so it is identical on every run).


## Faculty mark editing
Faculty users can open any student from Result Lookup and use the **Faculty: Edit Student Record** panel below the marksheet. Faculty can edit the student name, section, subject credits and marks (0–100). On save, the app recalculates grades, pass/fail status, total marks, percentage, SGPA, CGPA, credits earned, rank, class analytics and comparisons. Changes are saved in this browser's local storage and remain after refresh on the same browser/device. Imported CSV datasets are also saved locally.

**Demo limitation:** this project currently uses browser-side demo authentication and local storage. For real institutional use, connect it to a database and enforce faculty permissions on the server with secure accounts and an audit log.
