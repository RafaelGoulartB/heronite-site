---
title: "All-in-One Game Launcher for Linux and Windows | Heronite"
description: "Manage every PC game in one library on Linux and Windows. Group, filter, search and bulk edit Steam, Epic, GOG, Amazon and emulated games together."
eyebrow: Game library
headline: "One game library manager for Linux and Windows"
lead: "Heronite is a Linux and Windows game launcher and library manager. Its Collection holds every store, emulator and loose game in one place."
navLabel: Game library
summary: "One Collection for every store, emulator and loose game, with views, groups, bulk edits and a command palette."
order: 1
hero: ../../../assets/screenshots/focus-ori.webp
heroAlt: "Focus view in Heronite with Ori and the Will of the Wisps, its artwork, screenshots and How Long To Beat estimates."
og: /og/game-library.jpg
updated: 2026-12-31
highlights:
  - title: Grouped your way
    text: Group by status, store, genre or series, as a list or a grid.
  - title: Saved views
    text: Keep filters and sorting as presets like Playing now, Backlog or Finished.
  - title: Find anything fast
    text: Search forgives typos, and Ctrl+K opens any game, page or action.
  - title: A journal for each game
    text: Write notes on the same timeline as your play sessions.
faq:
  - q: Can I use Heronite on the Steam Deck?
    a: Yes. Heronite runs on SteamOS as an AppImage. The [Steam Deck guide](/guides/steam-deck/) has the setup.
  - q: Does importing from Heroic or Lutris change their files?
    a: No. Heronite only reads their files and never writes to them.
  - q: Does Heronite find cover art for emulated games?
    a: Yes. Every game added from a ROM folder gets art. A free SteamGridDB key adds community covers.
  - q: Can I undo a bulk edit?
    a: Yes. Press Ctrl+Z to undo the last change.
related:
  - /features/stores/
  - /features/play-time-tracking/
  - /docs/getting-started/
---

## How do I get all my games into one Collection?

- **Steam:** Heronite reads your [Steam](/features/stores/) libraries with no login.
- **Epic Games, GOG and Amazon Games:** log in on the **Stores** page and Heronite adds the whole library, installed or not.
- **Battle.net, EA app, Ubisoft Connect and Rockstar Games:** the games you install in each store app show up. On Linux, the store app runs in its own Wine prefix (a separate Windows folder for that app).
- **Microsoft Store and PC Game Pass (Windows):** Heronite adds games installed by the Xbox app, with no login.
- **Emulators:** Heronite [detects them](/features/emulation/) and scans your ROM folders.
- **Other launchers:** Heroic, Lutris, Bottles and Faugus games on Linux, and Playnite games on Windows, imported and kept in sync.

## Do I need to reinstall games to combine my libraries?

Start with what is already installed. If you play Steam games and use Lutris for an older title, keep both installed. On Linux, open **Settings → Connected apps → Other launchers** and enable Lutris import. Launch the game from your Collection to test it. Lutris still handles the setup you already use.

For the rest of your library, see [when to use Heroic or Lutris](/compare/heroic-vs-lutris/) or [how to import a Playnite library on Linux or Windows](/compare/playnite/).

For console games rebuilt for PC, [import your RecompLauncher or Quiver library](/guides/import-recomps/) to keep existing folders and bring over recorded playtime.

## Can I track games before I install them?

Open **Add game → No files yet** and enter a name. Heronite adds the game as **Plan to Play**. Use the status filter to see your backlog. [Extensions](/addons/extensions/) can add filters and sort orders of their own.

## How do I add a game that is not from a store?

Press <kbd>Ctrl</kbd> <kbd>N</kbd> (or **Add a game**) to add:

- A Windows program (`.exe`), run through [Wine or Proton](/features/wine-and-proton/) on Linux
- A native Linux program, an AppImage or a start script
- A browser game, by its web address
- A ROM, or a whole ROM folder

To add many games at once, choose **Add from folder** in the ☰ menu.

![The Add game dialog with fields for the title, square art and background, the platform, the Wine prefix and Proton version, and the program to run.](../../../assets/screenshots/add-game.webp)

*Adding a Windows game on Linux.*

## Software

Want to open OBS before you play without adding recording time to your [game statistics](/features/play-time-tracking/)? Open **☰ → Software** and choose a detected program or **Add a program…**. You can also add a mod manager or a controller mapper.

Turn on **Show in the library too** to find the program in your Collection. For quick access to your favorites, find **Software** in the ☰ menu and choose **Pin to the top bar**. You can pin other pages and actions from the same menu.

## List view

Switch from Grid or Focus to **List** to compare games side by side. Drag columns to move or resize them and click a heading to sort. Add your custom fields or a HowLongToBeat column to find a game you can finish this weekend.

Filter by supported language in the library, saved views and smart categories. On Linux, enable **ProtonDB** under **Settings → Metadata** to sort, group or filter by compatibility.

![The Collection in List view with a row for each game.](../../../assets/screenshots/collection-list.webp)

## How do I group, filter and sort my games?

**Focus** is a list with a details panel: cover, screenshots, description and a timeline of play sessions. The **grid** shows covers only.

On either layout, group games by:

- Status, such as Playing, On going, Plan to play or Finished
- Store
- Genre
- Series
- Release year or another field

Save filters and sorting as **views**, such as *Playing now*, *Backlog*, *Finished* or *Favourites*.

### How do I organize games by rating or recent activity?

Use half stars or a scale out of 100. Select several games to rate them together, then group the Collection by rating to find your favorites.

**Recent activity** uses the later of two dates, when you added a game and when you last played it. For Epic, GOG and itch.io, the purchase date counts as the date added when available. Try the sort order in the live preview in View options.

## How do I search the Collection?

Start typing anywhere in the Collection. Search forgives small typos, and <kbd>Enter</kbd> plays or installs the first result.

The **command palette** (<kbd>Ctrl</kbd> <kbd>K</kbd>) opens any page, runs any action and plays any game by part of its name. Press <kbd>→</kbd> on a game for its actions, like opening its settings or install folder.

![The command palette searching for "contr", listing Control and other matching games, with actions to play Control, open its settings or its folder.](../../../assets/screenshots/command-palette.webp)

*Searching "contr" in the command palette.*

## How do I edit many games at once?

1. Select games with <kbd>Space</kbd>, <kbd>Shift</kbd> with the arrow keys, or <kbd>Ctrl</kbd> <kbd>A</kbd>.
2. Press <kbd>F3</kbd>.
3. Change their status, genres, series, companies and more.

<kbd>Ctrl</kbd> <kbd>Z</kbd> undoes the change. You can rename and merge genres, companies and series, so *RPG* and *Role-playing (RPG)* become one.

## Where do covers and game details come from?

Covers, backgrounds and logos come from the stores and from Steam and Lutris metadata. So do descriptions and release dates. Two optional free keys add more:

- [SteamGridDB](https://www.steamgriddb.com) for community covers, good for emulated and DRM-free games
- [IGDB](https://www.igdb.com) for descriptions, genres and series

Each game shows **How Long To Beat** times, **ProtonDB** ratings on Linux, **anti-cheat status** from Are We Anti-Cheat Yet? and **achievements** from Steam and RetroAchievements. Add the keys in **Settings → Metadata**; [Metadata and art](/docs/metadata-and-art/) has the steps.

## Animated covers

Turn on **Settings → Appearance → Animated covers**. Filter SteamGridDB results for animated artwork or use your own GIF, animated WebP, APNG or video. Covers also animate in console mode. If you only see a still image, check that FFmpeg is available.

## Custom fields and the Bar layout

Add a field such as the game engine or purchase price, display it in Details and use it to filter games or build smart categories. Metadata updates preserve your fields. Choose **Bar** in the view options to expand the selected game's details below the grid.

## Can I keep notes on a game?

Yes. Every game has a **journal** for notes, such as where you left off or what you thought of an ending. It shares a timeline with your [play sessions](/features/play-time-tracking/) and the screenshots you took.
