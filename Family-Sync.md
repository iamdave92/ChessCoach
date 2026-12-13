# ChessCoach 5.1 • Private Family Sync

Anyone can use the public GitHub Pages app locally. The public build has no family project ID, web API key or owner identity. Family Sync is off until someone configures their own project or accepts a private invitation. The setup below is for one household. Only the owner needs a Firebase console account.

## Update the existing GitHub project

First export progress from each device you care about using the player icon → Export backup. Keep those files outside the repository. Do not uninstall or clear site data.

If you already installed 5.1, skip the patch. For a clean 4.0 checkout use ChessCoach-4.0-to-5.1.patch. For 5.0 use ChessCoach-5.0-to-5.1.patch. Choose only one. The following example assumes 4.0.

Download ChessCoach-4.0-to-5.1.patch into Downloads. In PowerShell in your existing OpeningCoach repository, check the working tree and the patch.

```powershell
git status --short
git apply --check "$HOME\Downloads\ChessCoach-4.0-to-5.1.patch"
```

If both return silently, apply it. Stop on an error so you can keep any local edits.

```powershell
git apply --index "$HOME\Downloads\ChessCoach-4.0-to-5.1.patch"
git diff --cached --stat
git commit -m "Add Opening Deep Dive"
git push
```

The existing GitHub Pages workflow rebuilds the app. Open your installed app online. Tap its offline status, choose Check offline files, then Update ready → Apply update and reload. The player menu should show 5.1. Keep the existing URL. On Android, open OpeningCoach-5.1.apk and choose Update. Using the PWA on Android is also fine. The APK and PWA have separate local data.

## One-time private setup

1. Choose your primary device with the most complete profiles. A desktop browser makes copying rules easier. If starting on desktop with an existing tablet backup, restore the backup on the desktop before enabling sync. Keep the owner installation available to create invitations.
2. At [Firebase Console](https://console.firebase.google.com/), create a **new dedicated project** for this household. Stay on Spark, leave Analytics off and do not attach a billing account. If prompted for billing or Blaze, stop. No Functions, App Hosting or Cloud Storage are needed.
3. Open Authentication → Sign-in method and enable **Anonymous**. Keep automatic anonymous account cleanup off if offered. Each installation gets a private Firebase identity behind the scenes. Players continue using the same profile picker.
4. Create the **(default)** Cloud Firestore database in Standard edition and production mode. Choose a nearby region. Keep its default locked rules until the next step. Do not use test mode.
5. In Project settings → General, register a web app with the web icon if needed. Skip Hosting. Find the web configuration's projectId and apiKey. Do not put them in source control. Do not use service account credentials.
6. From Home on your primary installation, tap the player icon → Family Sync → Set up a private family. Enter those two values and a device name. Choose Prepare private rules → Show my Firestore rules → Copy.
7. In the **dedicated** project's Firestore Database → Rules editor, replace the default rules with those copied from the owner app and publish. This pins the administrator to that device's actual UID. The source template alone contains a placeholder. Never replace another app's rules.
8. Return to the same installation. Choose Back to Family Sync → Start with these profiles. If rule changes are still propagating, wait and try again. Starting creates the initial document only if it does not exist. For an existing family, export a backup before using Recover existing family, which downloads its current data.

## Invite trusted devices

On the owner installation choose Family Sync → Invite a device → Copy. Send the full code privately. It is good for one device and expires after ten minutes. Anyone who redeems it can read and modify all shared profiles. Do not post it publicly.

On the receiving device, open the installed app from Home, then the player icon → Family Sync → Join with invitation. Enter a recognizable device name, verify the project ID with the owner, and choose what to do with the current local profiles.

- **Join and replace local profiles** is for a fresh install or a second copy of the same backup. It replaces local records with the shared ones.
- **Join and keep local profiles** shares existing local profiles as additional players. Duplicate names get numbers. It does not combine two histories into one player.

Complete an opening on one device, return Home and choose Sync now. On the other device, open Family leaderboard and sync. Compare scores. Then test a lesson in airplane mode, reconnect and repeat. If access is denied, check the project, database name, rules and device permissions. If a code was consumed or expired, cancel the incomplete setup and generate a new invitation.

## What moves between devices

All paired players share opening scores, review schedules, puzzle history, ratings, Rush records, XP, daily challenges, imported openings and repertoire branches. Leaderboards are derived from the synced records. The active player, unfinished board, display preferences, device credentials and extra puzzle CSV files stay local. Reimport extra packs on the other devices to play those puzzles.

The app queues completed activity locally. It syncs while open after play, on reconnect, on returning to the app and periodically while viewing Home or standings. It waits for a safe screen before changing visible family data. Return Home to refresh. Closing iOS completely can postpone sync until the next launch. Use one active tab per installation.

The server accepts a write only against the revision just read. Conflicting writers refetch and replay outstanding actions. Device sequence numbers prevent a lost reply from counting a completed activity twice. Concurrent results are applied in sync order. Distinct first puzzle attempts count once. Daily progress uses the furthest step for that day. If two people edit the same profile name, the later accepted rename wins. This is a shared household, with no per-player access boundaries.

## Privacy, cost and recovery

- Keep Firebase on the free [Spark plan](https://firebase.google.com/docs/projects/billing/firebase-pricing-plans). Quota exhaustion can interrupt sync. Local practice still works. Keep your web host's separate usage limits in mind.
- This design uses a single family document capped below 900,000 bytes. Each exchange downloads this document. The app pauses sync if it grows too large. It is intended for a household. It does not provide end-to-end encryption. Firebase holds the household data and the owner controls the project.
- Use trusted hosting. Other scripts hosted on the same web origin can access local application storage, including the device credential. Avoid running untrusted projects on the same GitHub Pages origin. Keep the owner browser profile private.
- The owner can remove a device in Manage devices. The removal blocks future server access. Already downloaded records remain on that device. Disconnecting locally only removes local sync credentials. Removed or disconnected devices can still play locally.
- Export periodic JSON backups. These contain personal progress, with no device credentials or sync queue. Disconnect before a local restore. Restoring does not replace the server copy. Keep a backup before deleting or reinstalling an app.
- Lost owner device? On a trusted installation, start setup again for the same project, publish the new owner rules and choose Recover existing family. The previous owner's UID loses its owner permission. Review paired devices. For a compromised project use a fresh project and a trusted backup.
- No server cleanup is required for an invitation to expire. Unused expired invitations can be deleted manually from the invites collection. Never share Firebase refresh tokens, credentials, private invitations or progress exports publicly.

## Maintainer checks

Run the normal tests listed in README.md. For isolated sync integration, use the Google Firestore emulator with a disposable test project only. Copy app/src/main/assets/family.rules.txt to a temporary file outside the repository, replacing OWNER_UID with owner123 for the test only. Run the emulator JAR with --host 127.0.0.1 --port 8823 --project_id demo-coach --rules followed by the temporary path. From another terminal run python tests/sync.py with Python Playwright installed. Restart the emulator with an empty database for each run. Set ENGINE to webkit for a second run. BROWSER can point to a specific executable. The tests stub Firebase Auth identities and send Firestore requests only to the local emulator.

References include [Firebase anonymous authentication](https://firebase.google.com/docs/auth/web/anonymous-auth), [Firestore rules for atomic operations](https://firebase.google.com/docs/firestore/manage-data/transactions#security_rules_limits) and [Firestore quotas](https://firebase.google.com/docs/firestore/quotas).
