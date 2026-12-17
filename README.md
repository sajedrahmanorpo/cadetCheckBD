<p align="center">
  <img src="assets/logo.svg" alt="CadetCheck BD" width="160">
</p>

<h1 align="center">CadetCheck BD</h1>

<p align="center">
  <b>ISSB Eligibility Checker — Bangladesh</b><br>
  Army, Navy, Air Force — এক ফর্মে তিন বাহিনীর eligibility check
</p>

<p align="center">
  <a href="https://cadetcheck-bd.vercel.app/">Live website</a> ·
  <a href="#features">Features</a> ·
  <a href="#courses-covered">Courses covered</a> ·
  <a href="#run-locally">Run locally</a>
</p>

---

ISSB has no single generic eligibility — it depends on the force and the
course. CadetCheck BD takes one form (personal details, education, physical
measurements) and gives a separate verdict for the **Bangladesh Army**,
**Bangladesh Navy** and **Bangladesh Air Force**, with a pass / fail / verify
checklist and the exact gap for anything that falls short — height, GPA, or
age counted on the course cutoff date.

## Features

- **One form, three verdicts** — Eligible / Not eligible / Needs verification
  for each force, with per-criterion checklist and exact gaps
- **বাংলা | English** language switch for the whole site, choice remembered
- **Smart form** — Science group shows Physics/Maths questions, glasses shows
  eyesight questions; height in ft/inch or cm
- **Air Force branch fit** — GD(P), GD(N), Logistics/ATC/ADWC/Meteorology or
  Admin, based on group, GPA and subject grades
- **English-medium path** — O/A level grade rules shown as a verify path
  instead of pretending GPA logic covers it
- **Compare table** — age, GPA, height, chest and eyesight side by side
- **Copy / save result**, sample profile, reset — no login, no data leaves
  the browser

## Courses covered

| Force | Course | Status |
| --- | --- | --- |
| Bangladesh Army | BMA Long Course | Next course — standard criteria |
| Bangladesh Navy | Officer Cadet 2027-B (2nd Group) | Open — deadline 7 Jan 2027 |
| Bangladesh Air Force | 96 BAFA Course | Open — deadline 6 Apr 2027 |

Criteria last checked: **16 December 2026**. Rules are kept as dated data per
course, so a new circular means updating the numbers and dates in one place.

## Run locally

No build step — plain static files (`index.html`, `assets/style.css`,
`assets/app.js`).

```bash
git clone https://github.com/sajedrahmanorpo/cadetCheckBD.git
cd cadetCheckBD
python3 -m http.server 8000
# open http://localhost:8000
```

Or simply open `index.html` in a browser.

## Tech

Semantic HTML, modern CSS with design tokens (Bangladesh-defence palette:
khaki paper, army olive, navy, steel blue, brass), light premium 3D depth
(layered paper notice board, gentle pointer tilt, press feedback — transform
only, reduced-motion respected), and vanilla JavaScript with the eligibility
rules kept separate from the verdict logic. Hind Siliguri for
Bangla, Plus Jakarta Sans / Newsreader / IBM Plex Mono for English and numbers.
Deployed on [Vercel](https://cadetcheck-bd.vercel.app/).

## Disclaimer

CadetCheck BD is an **unofficial** helper, not a government service. It does
not guarantee selection. Always confirm against the official circular and
apply through the official portals:

- Army — [join.army.mil.bd](https://join.army.mil.bd)
- Navy — [joinnavy.navy.mil.bd](https://joinnavy.navy.mil.bd)
- Air Force — [joinairforce.baf.mil.bd](https://joinairforce.baf.mil.bd)

Final eligibility is decided by the respective service headquarters, the ISSB
and the medical board.

## License

[MIT](LICENSE) © Sajed Rahman
