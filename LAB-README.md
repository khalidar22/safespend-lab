# SafeSpend — Lab (نسخة تجارب)

Experimental copy of the main app (`khalidar22/Safespend`), forked from main at
commit `d92396d`. **It is not the main app.** Experiments happen here; what
works is moved to main by hand, only when the owner says «رقّه».

## Hard rules
1. **Never merge this repo's branches into main.** The lab identity (storage
   keys, banner, title, base path) must not reach the main app: it would change
   main's storage key and orphan every user's saved data. Move successful
   features by cherry-picking *their* commits only.
2. **All localStorage keys live in `src/storageKeys.ts`** and carry `-lab`.
   A literal `'safespend-...'` string anywhere else in `src/` is a bug.
3. **No real personal data here.** Use a JSON export from main imported into
   this copy if realistic data is needed.
4. The December test runs on main only; nothing here touches it.

## Deploy
GitHub Pages via Actions (`.github/workflows/deploy-pages.yml`), base path
`/safespend-lab/`. Sync stays OFF in this copy.
