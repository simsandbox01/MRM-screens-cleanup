# MRM UI Refresh

Static HTML/CSS mock-ups of four MRM screens, restyled for the upcoming release. The screens keep the same fields and flows as the current app; this is a visual cleanup only (type, buttons, cards, spacing, section layout).

## Screens

| File | Screen |
| --- | --- |
| `index.html` | Landing page linking to all screens |
| `opd-visits.html` | OPD Visits: patient profile, Visit Details (Patient + OPD Room), recent entries |
| `ipd-admissions.html` | IPD Admissions: patient profile, Current Admission (Admission + Ward & Bed), admission history |
| `doctor-desk-queue.html` | Doctor Desk queue: sticky patient search, wait listed and attended lists |
| `doctor-desk-patient.html` | Doctor Desk consultation: profile, vitals, known conditions, symptoms, last visit |

## Structure

```
mrm-ui-refresh/
├── index.html
├── opd-visits.html
├── ipd-admissions.html
├── doctor-desk-queue.html
├── doctor-desk-patient.html
└── assets/
    ├── styles.css   # all shared styles and theme tokens
    └── app.js       # demo behaviour and sample data
```

No build step and no dependencies. The only external resource is the Inter / IBM Plex Mono font from Google Fonts; without a network connection the pages fall back to the system font.

## Viewing

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

then visit http://localhost:8000. To publish on GitHub Pages, push the folder to a repository and enable Pages on the default branch (root).

## Design notes

- **Font:** Inter at 500–700 weight; section titles bold uppercase. CR numbers use IBM Plex Mono in a light blue chip.
- **Colours:** defined as CSS variables on `:root` in `styles.css`. Primary accent navy `#1E3A8A` (hover `#172554`) with light blue `#EFF6FF` for hovers, chips and section headers; page ground `#EDEFEF`, white cards with `#D9DEDD` borders. A dark theme is included and follows the OS setting.
- **Profile bar:** white card (replaces the cyan band). Photo with photo date beneath, name, then Gender, Age, Marital Status, Mobile, Aadhaar and Address on one line.
- **Buttons:** one filled navy primary per area (Save, Add Next), outlined navy secondary, red-outlined Cancel, navy ghost links for Remarks / Show Approvals.
- **Sections:** every area is a bordered card with a grey title strip. On OPD and IPD, the main section (Visit Details / Current Admission) holds all action buttons in its header, with two clearly marked sub-sections inside.
- **Forms:** boxed fields with the label above, laid out in rows with column separators. Read-only values use a dashed grey box.
- **Tables:** shaded header row, row lines and hover; patient categories shown as coloured tags.
- **Visit purpose:** selected OPD visit purposes use the amber Diagnosis colour.
- **Doctor Desk:** slim top bar with Select Doctor and Next Patient; profile, compact vitals, known conditions and Save on one row.

## Responsive behaviour

Designed for desktop (1280px and up), checked down to 360px with no overflowing text. Below 1200px, OPD Patient and OPD Room stack, Known Conditions moves under the vitals and vitals tiles wrap. Below about 1000px, side-by-side sections stack and the queue search buttons move to their own row; below 700px, forms become a single column. Report tab labels wrap onto two lines when space is tight.

## Sample data

Patient names, CR numbers and other values are sample records from the staging environment, hard-coded in the HTML and `assets/app.js`.
