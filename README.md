# MRM UI Refresh

Static HTML/CSS mock-ups of the MRM registration, patient search and doctor desk screens, restyled for the upcoming release. The screens keep the same fields and flows as the current app; this is a visual cleanup (type, buttons, cards, spacing, passport-style forms).

## Screens

| File | Screen |
| --- | --- |
| `index.html` | Landing page linking to all screens |
| `opd-visits.html` | OPD Visits: patient profile, Visit Details (Patient + OPD Room) in the passport-style grid, recent entries, success message on save |
| `ipd-admissions.html` | IPD Admissions: patient profile, Current Admission (Admission + Ward & Bed), admission history, success message on save |
| `doctor-desk-queue.html` | Doctor Desk queue: sticky patient search, wait listed and attended lists |
| `doctor-desk-patient.html` | Doctor Desk consultation: profile, vitals, known conditions, symptoms, last visit |
| `patient-search.html` | Patient Search: basic and advanced search, results table, no-results state, Add Patient drawer |
| `opd-visits-passport-option.html` | Design option for OPD Visits: read-only fields shown as grey text or as greyed cells |

Clicking a row in the Patient Search results opens OPD Visits with that patient in the profile card.

## Structure

```
MRM-screens-cleanup/
├── index.html
├── opd-visits.html
├── ipd-admissions.html
├── doctor-desk-queue.html
├── doctor-desk-patient.html
├── patient-search.html
├── opd-visits-passport-option.html
└── assets/
    ├── styles.css   # all shared styles and theme tokens
    └── app.js       # demo behaviour and sample data
```

No build step and no dependencies. The only external resource is the Inter / IBM Plex Mono font from Google Fonts; without a network connection the pages fall back to the system font.

## Design notes

- Navy accent `#1E3A8A` for the app bar, primary and secondary buttons, checkboxes, links and active states; light blue `#EFF6FF` for section headers, chips and row hover.
- Passport-style forms: each field is a cell in a grid. Editable cells turn light blue on hover and show a navy line along the bottom while editing; read-only cells turn grey on hover.
- Type-ahead fields show "Start typing to see results" on click and a "Not found" state; Nationality and Religion show their fixed lists on click.
- Date fields open a calendar and also accept a typed date.
- Visit purpose pills use the amber Diagnosis colour when selected.

## Viewing

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

then visit http://localhost:8000. To publish on GitHub Pages, enable Pages on the default branch (root).
