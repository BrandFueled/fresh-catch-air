# Fresh Catch Air

An iPhone-friendly flying game: deliver fish, take Bob's bets, open the cooler.

- `index.html` is the whole game, built from `src/`. Change files in `src/`, then run `sh src/build.sh`.
- `version.json` changes on every build. The game compares it with its own version to show "New version ready".
- `sw.js` keeps the last version on the phone so it opens with no signal.
- `supabase/setup.sql` creates the one table for cloud saves (`fca_saves`). Run it once.

Pushing to `main` updates everyone. Players get the new version the next time they open the app.
