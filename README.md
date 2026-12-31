# Fleet Compliance Tracker

A lightweight, local-first document expiry register for small transport and fleet operators. Track vehicle registrations, responsible people, renewal dates, and document notes without a server or paid dependencies.

**Version:** 0.1.0 (initial release). This is an early-stage project, not an established or widely used service.

## Features

- Dashboard with unique vehicles, document totals, expired records and renewals due within 30 days.
- Add, edit and delete vehicle document records.
- Track insurance, fitness certificates, permits, road tax, PUC and GPS service.
- Search and filter by vehicle, document type, city, person or renewal status.
- CSV exports of the filtered register and full JSON backup/restore.
- Fictional demonstration records; no real customer, driver or company information is included.
- Browser-local persistence and no required external APIs.

## Getting started

Download or clone this repository. Serve the directory locally with Python for consistent browser storage:

```sh
python -m http.server 8000
```

Visit http://localhost:8000. No package install is needed. You may also open `index.html` directly, but browser storage behavior for file URLs varies.

Select **Load sample data** to explore. Add your own document records with the **Add document** button. Use **Backup JSON** before replacing sample data or transferring records to another browser. CSV export is for reporting, not restoration.

## How expiry status works

| Status | Definition |
|---|---|
| Expired | Expiry date is before the local calendar date |
| Due soon | Expiry is today or within the next 30 calendar days |
| Valid | Expiry is more than 30 calendar days away |

The date labels are operational reminders, not a determination of legal compliance. Document requirements vary by vehicle and jurisdiction; verify each due date independently.

## Data and privacy

Records remain in the browser's localStorage for the site origin. The app does not synchronize across machines or users, authenticate staff, send scheduled notifications, or store document files. Browser data can be lost if storage is cleared. Use routine JSON backups, store sensitive records privately, and never commit real business information to a public repository. The exported CSV escapes spreadsheet formula-like input.

## Tests

Run the dependency-free core tests using Node.js 22 or newer:

```sh
node --test tests/*.test.js
```

GitHub Actions is configured to run these tests on pushes and pull requests. See [manual verification](docs/testing.md) for browser-level checks.

## Project structure

- `index.html` — accessible document register and dialogs
- `style.css` — responsive interface
- `core.js` — date, record validation and CSV logic
- `app.js` — browser state, CRUD, filters and backup handling
- `tests/` — core unit tests
- `docs/` — testing and roadmap documentation

## Contributing

Bug reports and constructive contributions are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md), [the roadmap](docs/roadmap.md), and [security guidance](SECURITY.md) first.

## License

MIT. See [LICENSE](LICENSE).
