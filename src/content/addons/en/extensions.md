---
title: "Game Launcher Extensions for Linux and Windows | Heronite"
description: "Install Heronite extensions for Linux and Windows. Import Playnite achievements, export your games to CSV, check PC requirements and browse Steam news."
eyebrow: "Add-ons"
headline: "Extensions for your *game library*"
lead: "Add Steam news to a game page, import achievements from Playnite or export your whole library to a spreadsheet."
navLabel: "Extensions"
summary: "Add Steam news to a game page, import achievements from Playnite or export your whole library to a spreadsheet."
order: 0
hero: "../../../assets/screenshots/extensions.webp"
heroAlt: "The Extensions browser in Heronite showing Boot Video permissions and the Custom Importer, Import PA Achievements and Library Exporter entries."
og: "/og/extensions.jpg"
updated: 2026-12-31
related: ["/addons/make-and-share/", "/guides/playstation-library/", "/compare/playnite/"]
---

## How to install an extension

1. In the desktop app, open **☰ → Add-ons → Extensions → Browse**.
2. Select a name and read what the extension can access. Check its author and the sites and files it needs.
3. Choose **Install** and review the requested permissions. Return to **Installed** to manage it.

Extensions run separately from the launcher. Each extension in the [catalogue](https://github.com/RafaelGoulartB/heronite-addons/tree/main/extensions) goes through review. Check the permissions even when an extension has been reviewed.

## Community extensions

- [Custom Importer](https://github.com/TIGamingTV/HeroniteCustomImporter) by TIGamingTV takes a downloaded game folder and its executable, moves the game to your chosen storage location and adds artwork. Check the destination first, as leftover files go to the trash.
- [Import PA Achievements](https://github.com/Gameil7/heronite-addons-repo/tree/main/import-pa-achievements) by Gameil reads `AchievementSummary.csv` exported by PlayniteAchievements. [Import your Playnite games](/compare/playnite/) first so there are games to match.

## Which extensions does Heronite make?

- **Library Exporter** saves your games, stores, ratings and play time as CSV, JSON or HTML. Open the CSV in a spreadsheet to sort your backlog.
- **PC Check** compares a game's Steam requirements with your hardware. **Players Now** shows how many people are playing it on Steam.
- **Steam News** adds patch notes and news to the game page. Move that section in **Settings → Appearance → Game sections**.
- **Boot Video** plays a video when the app or console mode starts. **Viewer Mode** hides Play, Install and Uninstall. Press `Ctrl+Alt+V` to toggle it.
- [PlayStation Library](/guides/playstation-library/) lists the PS4 and PS5 games you played, their play time and trophies.

Extensions can also display information in **Quick facts** and **Details** on a game's page. The fields depend on the extension you installed.

### Reviews and game libraries

- **[Reviews & Scores](https://github.com/RafaelGoulartB/heronite-addons-official/tree/main/extensions/reviews-and-scores)** compares critic and player reviews. Rate games out of ten and filter by score.
- **[Mobile Game Library](https://github.com/RafaelGoulartB/heronite-addons-official/tree/main/extensions/google-play-library)** brings your Android games from Google Play into the Collection.
- **[Hybrid Console Library](https://github.com/RafaelGoulartB/heronite-addons-official/tree/main/extensions/nintendo-library)** adds Nintendo Switch and Switch 2 games.

Both library extensions read a public Exophase profile for covers and play time. They add library entries without downloading the games.

## Can I build my own?

Extensions can add library filters, sort orders, keyboard shortcuts and pages. Start with the [extension reference](https://github.com/RafaelGoulartB/Heronite/blob/main/docs/extension/extensions.md) and [submit your package for review](/addons/make-and-share/).
