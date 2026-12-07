# HYROX control environment

## Keep one file per athlete

- Create one control file per athlete and one base programme file per athlete.

- Never put several athletes in one workbook with a tab each unless the user explicitly justifies a combined file and confirms that exception in the same request.

- Move an athlete to a new separate file as soon as a combined file exists and trash the combined file instead of leaving both copies in use.

- Keep each athlete access code out of the app and out of shared files and store codes only in a private file only the owner can open.

- Leave a new athlete programme blank when the athlete profile has not been provided and do not invent loads or scores to fill it.

## Build the base programme at cycle start

- Create the base programme at the start of each month or cycle as planning work and keep daily adjustment as separate work later.

- Write the sessions in the structure the user approved for that cycle with a warm-up for each day and the main lifts before targeted accessories.

- State in one line what each step is for before you give multi-step instructions so the user can follow and learn the sequence.

- Report the exact file and tab to check and say what is new, what was already there and what changed.

## Keep the deposit format stable for automation

- Fix the meaning of each column once for the environment and reuse that mapping for every athlete file.

- Start written text with an uppercase letter and write cycle and day values in one stable form for the whole cycle.

- Write type and status only from the closed list agreed for the environment and never add free text variants or lowercase forms.

- Treat a value outside the agreed list as an error to report and fix in the sheet and never guess a mapping for it in the app.

- Read the written range back and check every deposited cell against the agreed forms before you say the app can populate from it.

## Automate population and reason only on the contrast

- Populate the app from the sheet by the fixed mapping as automation and do not reason row by row to place values.

- Reserve reasoning for contrasting the athlete scores and perceptions with watch or band metrics such as sleep and readiness and for adjusting the planned day from that contrast.

- Test the automation end to end before reporting it working by checking that a valid code returns only that athlete programme and an invalid code is rejected.

- Check the access setting on the script endpoint with a test that does not rely on the owner login and fix a login-only response before calling the automation reachable.

- Verify the public surface the user will actually open and when the public link still shows an older version say so plainly instead of reporting the internal version as live.

## Available connectors

- [Google Sheets](/opt/hatch/connectors/google_sheets/CONNECTOR.md) for creating, reading and writing the per-athlete control and programme files.

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.

## Websites

- [Garmin Connect](https://connect.garmin.com/) for watch activities, sleep and recovery figures when no connector provides them. Carry the athlete and the date range into `browser.browse` and verify each figure with its date and unit before contrasting it with a score.

## Alternatives for better results

- Design or change the sessions themselves with [Workout Planning](/opt/muse/skills/workout-planning/SKILL.md) and read recovery trends with [Fitness Tracking](/opt/muse/skills/fitness-tracking/SKILL.md) and use this skill only for the file, format and automation layer.

- When a profile or a metric is missing, leave that part blank and say what is missing instead of filling it with a plausible value.
