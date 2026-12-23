# BOB World — Season 3

## Features
- Deterministic 5,941-tile hex world with continents, lakes, rivers, beaches, forests, grasslands, mountains, deserts and snow.
- Pan, zoom, tile inspection, elevation shading and map layers.
- Firebase email/password accounts; one nation per account.
- Nation creation with seven connected starting land tiles.
- Nations can establish named cities on their own territory. Each city begins with a population value of 10,000.
- A nation may select one established city as its capital; the capital is shown with a star on the map.
- The tile inspector has an Actions dropdown. On your own territory it offers city creation or capital selection; on adjacent unclaimed land it offers a claim request.
- Nations can request one adjacent unclaimed land tile at a time. The request stores a Unix timestamp in seconds; after 3,600 seconds (one hour), choose Complete claim in that tile's Actions dropdown.
- Cities, nation capitals, and territory synchronize live across clients.
- Official world seed is read-only on the website.

## Run locally
Serve this folder using a web server, e.g. `python -m http.server 8000`, then visit http://localhost:8000.

## Firebase setup
1. Enable Authentication > Email/Password.
2. Create a Cloud Firestore database.
3. Publish the included `firestore.rules`.
4. Ensure `worlds/season3` exists with a numeric `seed` field.
5. Keep world settings writes restricted to a trusted backend using Firebase Admin SDK.

## Firestore collections
- `worlds/season3`: official world settings.
- `profiles/{uid}`: account-to-nation link.
- `nations/{uid}`: nation name, color, capital city and territory.
- `tileOwnership/{tileId}`: claimed tiles.
- `cities/{tileId}`: one city per owned tile.
- `expansionState/{uid}`: one active expansion request per nation, with `requestedAtUnix` (Unix epoch seconds). Firestore rules validate the timestamp and enforce the full 3,600-second wait.

## Expansion and security
- Expansion targets must be unclaimed land adjacent to existing territory.
- One pending request per nation; another can be submitted after the previous request is completed.
- Firestore rules enforce the one-hour wait by converting the stored Unix timestamp to a Firestore timestamp and comparing it with trusted request time.
- The website displays the remaining time and only enables completion when the hour has elapsed.
- Client-side UI is not a security boundary. Keep the Firestore rules published; use trusted backend code for future high-impact gameplay operations.
