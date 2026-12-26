# Verify SES website

## Feature map

| Feature | What to try | Expected result |
| --- | --- | --- |
| Home | Use the keyboard to open and dismiss the mobile menu. Follow Pricing and both hero links. | Focus returns to the menu toggle. Pricing, the demo and the contact section open at their intended targets. |
| Resources | Follow Resources from the homepage and demos. Download the worksheet and inspect the toolkit inquiry. | The single-flow PDF has fillable fields. The multi-flow toolkit is marked in development. The inquiry targets the correct address and subject. |
| Handover check | Open Check your flow or follow the preview link. Toggle individual checks, download a plan, select its on-page text, reset and inspect three sample rows. | The download and selectable text match. Both list only open actions and a sign-off reminder. Answers clear on reload. The worksheet stays free. The full toolkit remains private. |
| Power Apps | Open Projects, inspect the Power Apps inquiry link and try both demo galleries. Submit an equipment request, assign a reviewer and approve it. | The canvas app shows the model-driven decision. Both views reset together. A refresh restores sample data. No Microsoft account or external connection is involved. |
| SharePoint SPFx | Cycle through screenshots, open and dismiss the gallery, then launch the interactive demo. | Each image loads and the demo opens with 25 fictional assets. |
| Reset | Edit a demo record, cancel reset and then confirm reset. | Cancel retains the edit. Restore brings back the original record. |
| Mobile toolbar | Measure the open demo at 14 widths from 320 to 1440 pixels before interacting. Tap Discuss Your Project on small screens. | Every button fits. The dialog closes and focus moves to the contact heading. |

The runner checks lint and the TypeScript and Vite build in slimzz-ses-site, then exercises the built site and its embedded demo in Chromium. Contact checks inspect links and focus only. Live mail delivery and the hosted deployment are outside this check.

## Run locally

Use Node.js 24 and Python 3.12 on macOS or Linux. On Windows use WSL with a Linux checkout. Start at the repository root in a clean development copy.

```sh
python3 -m venv quality/.venv
. quality/.venv/bin/activate
python -m pip install -r quality/requirements.txt
python -m playwright install --only-shell chromium
python quality/verify.py --install
```

For later checks in the same environment, run `python quality/verify.py`. After a lockfile change, use `--install` again to reinstall the locked npm dependencies. An existing compatible Chromium binary can be selected with the `SES_CHROMIUM` environment variable.

The process stops at a failed step. Read the first failure in the log. Each run prints a fresh folder under `quality/evidence/` for screenshots. The browser uses temporary profiles and a loopback server. Keep evidence out of commits.

## Independent review

Give a fresh reviewer the change request, base and candidate revisions, and the changed files. Ask them to reproduce the intended result, try a neighboring failure and check that the test would fail without the fix. Keep the review separate from the author's conclusion.

Record the revision, case, expected result, observed result, command and evidence, reviewer, and any blocked checks. Use synthetic inputs. If the issue requires real permissions or a live service, state exactly what still needs validation in an authorized test environment.
