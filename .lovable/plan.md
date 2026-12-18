# Link venues to boards and add a Venues tab in Admin

## What you will get

1. **Boards carry a venue.** A host who has set up a venue can attach it to a board. The venue name then shows under the board's name everywhere the board appears.
2. **A Venues tab in Admin** listing every venue with its name, owner and plan tier.

## How linking works

- **New Game screen:** if you have a venue, a "Venue" choice appears with your venue selected by default and a "No venue" option. If you have no venue yet, a short line links to the venue setup page instead.
- **Existing boards:** the host controls get the same choice, so a venue can be added, changed or removed later.
- **Who can link what:** a board can only be linked to a venue owned by that board's host. This is enforced on the server, not just hidden on screen.
- **Renaming a venue** updates the name on all of its boards automatically.
- **Removing a venue** leaves its boards intact; they simply stop showing a venue.
- **Boards that already exist** start with no venue. There are no venues saved yet, so nothing needs to be carried over.

## Where the venue name shows

A small line with a building icon under the board name on:

- Dashboard cards (active and past)
- Lobby
- Live board
- Broadcast screen, both the signed-in one and the public share link
- Game Over page

Boards without a venue look exactly as they do today. Custom branding (company name, logo, colours) is unchanged and sits alongside the venue name.

## Venues tab in Admin

A fifth tab next to Games, Users, Winners and Hosts, visible to Super Admins only, with one row per venue:

| Column | Shows |
| --- | --- |
| Venue | Venue name |
| Owner | Owner's name and email |
| Plan | Founders Edge (with slot number) or Standard |
| Monthly price | The placeholder price on record |
| Status | Active or inactive |
| Boards | How many boards are linked to it |
| Created | Date added |

Newest first, with a search box for venue or owner name. It is a read-only list; the existing Venues count card stays.

## Build order

1. Add the venue link to boards in the database, with the ownership check and the rename sync.
2. Add the venue choice to New Game and to the host controls.
3. Show the venue name on the six screens above.
4. Add the Super Admin venue list and the Venues tab.
5. Check it end to end: link a venue on a new board, see the name on each screen and on the public broadcast link, rename the venue, remove the link, confirm a host cannot attach someone else's venue, and confirm a non-admin cannot load the venue list.

## Technical details

- Migration on `public.games`: `venue_id uuid null references public.venues(id) on delete set null` and `venue_name text null`, plus an index on `venue_id`. The name is a copy on the board because `venues` is readable only by its owner; players and the public broadcast screen read the board, not the venue.
- `BEFORE INSERT OR UPDATE OF venue_id, host_id` trigger on `games`: when `venue_id` is set, require `venues.owner_user_id = games.host_id` (raise otherwise) and fill `venue_name` from the venue; when null, clear `venue_name`. Clients cannot write `venue_name` directly to a different value.
- `AFTER UPDATE OF venue_name` trigger on `venues` to refresh `games.venue_name`, following the existing `sync_game_players_from_profile` pattern. Helper functions are `SECURITY DEFINER` with a fixed `search_path` and no execute grant to `anon`/`authenticated`.
- No change to existing `games` or `venues` policies.
- Add `venue_name` to the column list in the public overlay server function and to the game reads used by lobby, live, results and dashboard.
- New `listAdminVenues` server function in `src/lib/admin.functions.ts` (`requireSupabaseAuth` + `assertSuperAdmin`, reads with `supabaseAdmin`), returning venue rows joined with owner display name, owner email and linked-board count; new `AdminVenue` type in `admin.types.ts`; new `VenuesTable` in `_app.admin.tsx`, called with `invokeAuthed`.
- A small test covering the ownership rule (own venue accepted, another host's venue rejected, null clears the name).

## Optional ideas (not included unless you ask)

- **Fix the Founders Edge slot count.** The venue page counts existing venues from the browser, but each person can only see their own, so every new venue would currently be given slot 1 of 10. Moving that count to the server would make the plan tiers shown in the new tab trustworthy. I recommend doing this alongside.
- Add a "My Venue" link to the Dashboard so the setup page is reachable without typing its address.
- Let Super Admins change a venue's plan or mark it inactive from the new tab.
- Filter the Admin Games tab by venue.
