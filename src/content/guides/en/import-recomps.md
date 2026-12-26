---
title: "Import RecompLauncher and Quiver games into Heronite"
description: "Import games from RecompLauncher and Quiver Launcher without reinstalling. Keep saves in place, bring over playtime and decide which launcher handles updates."
eyebrow: "RecompLauncher + Quiver"
headline: "How to import games from *RecompLauncher and Quiver*"
lead: "Heronite can launch games already installed on this PC from their existing folders. Your files and saves stay in place. You choose when Heronite starts managing updates."
navLabel: "Import from RecompLauncher and Quiver"
summary: "Add existing installs and playtime to your Collection without moving folders."
order: 8.5
hero: "../../../assets/screenshots/import-recomps-en.webp"
heroAlt: "Heronite command palette with Import recomps selected for installations from RecompLauncher or Quiver Launcher."
og: "/og/import-recomps.jpg"
related: ["/features/recomp-launcher/", "/features/play-time-tracking/", "/features/game-library/"]
updated: 2026-12-26
---

## Add installed games to your Collection

1. On the PC where you play, [open Heronite](/download/) and press <kbd>Ctrl</kbd> <kbd>K</kbd>. Type **Import recomps** and press <kbd>Enter</kbd>.
2. Review the detected installations. Deselect any games you want to leave out.
3. Check the count on the **Import** button and confirm. Open a game from your **Collection** to check that it finds your save.

If you have yet to install the port, use [Browse recomps](/features/recomp-launcher/) to search both catalogs.

## Which playtime records transfer?

| Source | What Heronite can import |
|---|---|
| RecompLauncher | Total playtime, last played date and recorded individual sessions |
| Quiver Launcher | Total playtime and last played date, without reconstructing individual sessions |

Heronite reads the records available in the local library. A game imported from Quiver can therefore show more hours in total than the sum of the sessions on its [timeline](/features/play-time-tracking/).

## Which launcher should update the game?

You can keep using the original launcher for updates after importing. Heronite follows its changes. **The first time you update that game in Heronite, Heronite takes over its folder.** From then on, use Heronite to update that title. You can make this choice separately for each game.

Importing does not create a backup. Keep the original folder and [back up your saves](/features/saves-and-backups/) before deleting files or removing an installation.

## Why does it say “Nothing to import”?

- Check that the game is installed on this PC. A catalog listing alone is not enough.
- Start the game in its original launcher. If you moved the folder, check the executable path.
- Search your Collection. Heronite skips games that already launch from the same executable.
- Quiver entries that use a Windows installer or are still in setup may be skipped. If the program works, you can [add the executable manually](/features/game-library/). This route does not import the other launcher's history.
- If you added a GitHub repository directly in Quiver, the project needs a match in at least one of the two catalogs for Heronite to recognize it.
