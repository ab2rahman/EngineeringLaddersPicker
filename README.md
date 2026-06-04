# Engineering Ladders Picker

A small static web app for self-assessing engineering career level signals using the Engineering Ladders framework.

Users pick a level from 1 to 5 for each axis:

- Technology
- System
- People
- Process
- Influence

After all five choices are selected, the app shows the closest reference role/level match, a summary, a radar chart, closest reference levels, and an exportable PDF report.

## Features

- Guided 1-5 picker with descriptions for every axis level
- Hidden result until all five levels are selected
- Closest reference match across Developer, Tech Lead, Technical Program Manager, and Engineering Manager ladders
- Radar chart visualization
- Copy summary action
- PDF export with chart, selected levels, framework notes, and closest matches
- Dark cyber visual style matching `abduarrahman.com`

## References

This app is based on the public Engineering Ladders framework:

- [Engineering Ladders](https://www.engineeringladders.com/)
- [Developer](https://www.engineeringladders.com/Developer.html)
- [Tech Lead](https://www.engineeringladders.com/TechLead.html)
- [Technical Program Manager](https://www.engineeringladders.com/TechnicalProgramManager.html)
- [Engineering Manager](https://www.engineeringladders.com/EngineeringManager.html)

## Run Locally

Open `index.html` in a browser, or serve the folder with a static server:

```bash
python3 -m http.server 4173
```

Then open `http://localhost:4173/`.
