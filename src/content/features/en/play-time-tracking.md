---
title: "PC Playtime Tracker for Steam and Non-Steam Games | Heronite"
description: "Track playtime across Steam, Epic, GOG, emulators and standalone PC games on Linux and Windows. See session history, weekly stats and your gaming year in review."
eyebrow: Play time tracking
headline: "Track play time, gaming statistics and your year in review"
lead: "Heronite tracks play time for every game you launch from it, from any store, on Linux and Windows. It needs no setup and no account."
navLabel: Play time tracking
summary: "Every session recorded, statistics by week, month and year, a yearly backlog goal and a year in review you can share."
order: 6
hero: ../../../assets/screenshots/statistics.webp
heroAlt: "Heronite's Statistics Overview for October 2026: 32h 56m time played, a 16-day streak and 61 sessions, cards for Journeys, Goal for 2026, Discovery and Album, and a colour-coded day-by-day chart of hours per game."
og: /og/play-time-tracking.jpg
updated: 2026-12-31
highlights:
  - title: Week, month, year
    text: Total time, streaks and a day-by-day chart for each period.
  - title: A yearly backlog goal
    text: Set how many games to beat this year and track your pace.
  - title: Your year in review
    text: Full-screen stories of your year, ending in a card you can share.
  - title: Screenshots with F10
    text: Heronite files each capture under the game you are playing.
faq:
  - q: Does Heronite track play time for emulated games?
    a: Yes. Heronite records emulated games like any other game you launch from it.
  - q: Does Heronite work as a backlog tracker?
    a: Yes. Mark games Plan to play, Playing, Beaten or Abandoned, and set a yearly goal for games beaten.
  - q: Is my play history sent anywhere?
    a: No. Heronite saves sessions as plain JSON files in its data folder on your PC. See [Files and folders](/docs/files-and-folders/).
  - q: Does Heronite import screenshots from other tools?
    a: Yes. Heronite reads a folder with one subfolder per game, such as Xbox Game Bar captures, and matches them to games by name.
related:
  - /features/game-library/
  - /features/saves-and-backups/
  - /features/console-mode/
---

Play time shows under each cover, in a game's details, on its timeline and on its console mode page.

Heronite saves everything on your PC as plain JSON files, with no telemetry. To back it up, see [saves and backups](/features/saves-and-backups/).

## How do I track playtime for non-Steam games?

Connect Epic or GOG under **Stores**. For a standalone PC game, press <kbd>Ctrl</kbd> <kbd>N</kbd> and [add the executable to your Collection](/features/game-library/).

Launch the game from Heronite, play and quit normally. Check the session length on the game's timeline. To compare it with other games, open **Statistics** and select **All time**.

Heronite keeps this record locally. [Adding the game to Steam](/guides/add-non-steam-games/) creates a shortcut without transferring these hours to your Steam profile. Earlier playtime from other launchers is only available when the source provides it for import.

You can also track games started outside Heronite, whichever store they came from. Keep Heronite running while you play. If a launcher closes as soon as the game opens, you can change how Heronite detects that game’s running process.

## Where do I see my gaming statistics?

Open **Statistics** with <kbd>Ctrl</kbd> <kbd>6</kbd>. Choose **Week**, **Month**, **Year** or **All time** at the top, and use the arrows to change period. The **Overview** tab shows:

- Total time played, compared with the period before
- Days played, your play streak and the number of sessions
- Your busiest day and your top games
- A **day-by-day chart** where each colour is a different game

The other tabs:

- **Journeys** shows your games over time and which ones you played at the same time.
- **Backlog** follows your goal and the games you beat.
- **Discoveries** points out things like going back to an old game after months away.
- **Album** collects the screenshots you took.

## How do I set a yearly backlog goal?

1. Open **Statistics** (<kbd>Ctrl</kbd> <kbd>6</kbd>) and its **Backlog** tab.
2. Set a goal for the year with the minus and plus buttons.

A progress ring shows how many games you have beaten, whether you are on track and what pace you need. Heronite compares your hours with **[How Long To Beat](https://howlongtobeat.com)**.

![Heronite's Backlog tab for 2026: 9 games beaten, a ring showing 9 of the goal of 12, a timeline of beaten and abandoned games along the months, and a bar of every status in the whole Collection.](../../../assets/screenshots/stats-backlog.webp)

*The Backlog tab with its goal ring and timeline of beaten games.*

Beneath the ring:

- A timeline of the year, with beaten games above the line and abandoned ones below
- The hours you put into games you beat and into games you abandoned
- How many days you take from first session to beaten (the median)
- Your Plan to play queue and how long it would take at your usual pace

## How do I open my gaming year in review?

Open the banner on the **Statistics** page, or press <kbd>Ctrl</kbd> <kbd>K</kbd> and type "Year in review". Heronite shows your year as **seven full-screen stories**, at year end or any time before.

![The first year in review story, Your 2026 in games, with the number of days, games and sessions next to a wall of game covers.](../../../assets/screenshots/year-in-review.webp)

*The first story, over a wall of covers.*

The stories cover your busiest month, longest streak, longest break and game of the year. The last ones show when you usually play, then a wrap-up. **Copy summary** copies a short text of your year to post anywhere.

![The last year in review story, That is a wrap, with the number of screenshots taken, the list of games beaten and a shareable card with total hours and the top three games.](../../../assets/screenshots/year-in-review-wrap.webp)

*The last story ends with a card for your year, ready to share.*

## How do I capture an achievement?

In **Settings → Achievements**, save a screenshot for every unlock or only for rare ones. On Linux you can save a 30-second replay instead. Find these moments in the Journal and your year in review.

For local achievements, open the game's page to see which files Heronite checked. It reads them without changing them and keeps your progress even if a save disappears.

![Capture options for achievement moments.](../../../assets/screenshots/achievement-moments.webp)

## How do I add notes and screenshots to my play history?

Each game has a **journal** for notes, such as where you left off. It sits on the same timeline as your sessions.

For screenshots, press <kbd>F10</kbd> while playing. Heronite matches the screenshot to the game, and you can change the key in **Settings → Screenshots**. The **Album** tab and each game's page show what you captured.

Next: [download Heronite](/download/).
