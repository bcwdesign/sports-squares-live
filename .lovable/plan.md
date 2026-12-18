# Run score checks only for eligible game times

## What is happening now

The every-minute score job checks for boards with live-score tracking enabled, BALLDONTLIE connected, and a status of lobby, locked, or live. It does not check the scheduled start time before calling the provider.

The current data includes an NBA board still marked live with a November 18 start time and an NFL lobby board with a November 26 start time. Those old statuses make both boards eligible even though their scheduled dates have passed weeks ago.

The same background job also handles NFL board randomization and final recap videos. Those tasks must continue independently of score eligibility.

## Intended behavior

- Call BALLDONTLIE only for connected, automatically tracked NBA/NFL boards whose scheduled start has arrived and is within the last 12 hours, with status lobby, locked, or live.
- The 12-hour window is a proposed safety limit to stop abandoned boards from polling indefinitely. It includes overtime and ordinary delays; exceptionally long postponements require updating the scheduled start or a manual score refresh.
- Do not call the score provider for future games, old unfinished boards, completed boards, disconnected boards, or boards with tracking disabled.
- When no eligible boards exist, skip the score-provider pass without writing score timestamps or repeated idle messages.
- Do not mark old boards completed, change scores, or delete game data just to stop polling.
- Keep scheduled NFL board locks and pending final recap processing working even when there are no live score checks.
- Keep New Game schedule selection and explicit manual refresh behavior unchanged.

## Implementation order

1. Introduce a shared, testable score-eligibility rule using the stored `game_date_time`, tracking settings, provider connection, sport, and board status. Missing or invalid start times are skipped by automatic checks rather than assumed live.
2. Apply the time window in the background job's database query so old and future boards are not loaded for score syncing. Page through eligible boards deterministically so the response limit cannot silently omit games.
3. Recheck automatic eligibility inside the shared score-sync helper immediately before fetching from BALLDONTLIE, including host-triggered automatic updates. Preserve explicit manual refreshes. This prevents open tabs or a settings change between selection and syncing from bypassing the rule.
4. Keep board-randomization and final-recap passes independent: an empty score list must not return early from the entire job.
5. Add focused tests and verify the authenticated background endpoint, then publish the application change so the existing scheduled callback uses the updated behavior.

## Verification

Use mocked provider calls; do not generate paid recap videos for tests.

- No eligible games means zero BALLDONTLIE requests.
- Future lobby/locked games generate no score requests.
- Games become eligible at the scheduled start and stay eligible through the proposed 12-hour window.
- Old boards still marked live or lobby are skipped, including the two stale records identified above.
- Disabled tracking, missing provider IDs, completed boards, and missing/invalid start times are skipped automatically.
- Eligible NBA and NFL boards still receive score updates with orientation, regression protection, winner snapshots, and completion behavior preserved.
- Automatic tab refresh cannot bypass eligibility; explicit manual refresh remains available.
- NFL randomization and pending final recaps still run when the score pass is empty.
- Missing or incorrect scheduled-callback credentials still reject the request.
- Run the focused tests and check the latest application build results.

## Technical scope

Changes stay in the existing score-sync server helpers and declarations, plus focused tests outside the routes folder. No schema migration, schedule change, new job, or credential change is required.

The existing timer remains every minute: 1,440 lightweight checks per day, with up to roughly one minute before an eligible game begins automatic polling, plus provider/network delay. This preserves current score freshness and scheduled board-lock timing. It eliminates idle BALLDONTLIE requests, not the timer's database checks or all idle Cloud costs. The daily log cleanup stays unchanged. Fully stopping and restarting the timer when work appears would be a separate scheduling change, not part of this targeted fix.
