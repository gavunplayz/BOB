# BOB World — Season 3

## Current features
- Deterministic procedural hex world (radius 44 / 5,941 tiles).
- Continents, oceans, lakes, rivers, beaches, forests, grasslands, mountains, deserts and snow.
- Pan, zoom, tile inspection, elevation shading and map layers.
- Firebase email/password accounts.
- One nation per Firebase account.
- Nation creation with a name and color.
- Capital selection from unclaimed land.
- Seven connected starting land tiles claimed atomically.
- Live tile ownership updates and colored nation territories/borders.
- Official world seed is read-only from the website.

## Run locally
Serve this folder using a web server, e.g. `python -m http.server 8000`, then visit http://localhost:8000. ES modules mean you should not open index.html as a file.

## Firebase setup
1. Enable Authentication > Email/Password.
2. Create a Cloud Firestore database.
3. Publish the included `firestore.rules` rules.
4. Ensure `worlds/season3` exists with a numeric `seed` field. If absent, the site uses fallback seed `31032026`.
5. Ensure the official seed is written only by a trusted backend using Firebase Admin SDK. Client writes to this document are denied.

The Firebase web API key is a public project identifier, not a server credential. Firestore security rules are essential. Do not enable public test mode.

## Claiming rules
- One nation per Firebase Auth UID.
- Nation ID and profile ID are the Firebase UID.
- Capital must be an unclaimed land tile.
- A starting nation claims seven connected, unclaimed land tiles.
- Nation, profile, and tile ownership records are written in one Firestore transaction.
- Tile ownership records are immutable from clients; nations cannot be deleted or renamed through the website.
- Concurrent claims are checked transactionally so two players cannot claim the same tile.

## Firestore collections
- `worlds/season3`: official world settings; public read, no client writes.
- `profiles/{uid}`: one-to-one account-to-nation link.
- `nations/{uid}`: nation metadata and starting territory.
- `tileOwnership/{tileId}`: immutable owner/color data for each claimed tile.

## Security note
For a production game, sensitive gameplay operations (movement, expansion, diplomacy, war declarations, action points and combat resolution) should be performed by trusted backend code with strict validation, not by trusting browser state.
