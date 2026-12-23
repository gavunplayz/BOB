# BOB World — Season 3

First development milestone: deterministic procedural hex world preview, elevation shading, terrain inspection, map controls, Firebase Authentication, and Firestore world-seed persistence.

## Features
- Large hexagonal world: radius 44, 5,941 tiles.
- Multiple continents, islands, oceans, inland lakes, beaches, rivers and biomes.
- Seven elevation levels, independent of biome.
- Seeded generation: the same seed recreates the same geography.
- Pan, zoom, tile selection, tile inspector and display toggles.
- Firebase email/password registration and sign-in.
- Firestore stores the world seed and generation metadata, not thousands of redundant tile documents.

## Run locally
Serve the folder using a local web server, for example:
python -m http.server 8000
Then open http://localhost:8000. Do not open index.html directly because this project uses browser ES modules.

## Firebase setup
1. In Firebase Console, enable Authentication > Email/Password.
2. Create a Cloud Firestore database.
3. Sign in once, then copy the administrator UID from Authentication > Users.
4. Replace REPLACE_WITH_ADMIN_UID in firestore.rules with that UID.
5. Publish the rules in Firebase Console > Firestore Database > Rules.

The supplied Firebase web API key identifies the Firebase project; it is not a server credential. Keep Firestore protected. The included rules allow authenticated users to read the shared world seed, but only the configured administrator UID can write it. Do not use public test-mode rules for a live game.

## World generation
Initial preview seed: 31032026. New world creates a different local preview. Save world settings to Firebase publishes its seed as the official Season 3 geography. Signed-in visitors load the saved seed.

## Next milestones
Nation registration and claiming, ownership borders, account-to-nation linking, persistent game actions, troop positioning, war declarations and battle resolution are not implemented yet. These will require server-enforced permissions and validation; client-side UI alone must never authorize game actions.
