---
title: "Heroic vs Lutris on Linux and Steam Deck | Heronite"
description: "Choosing between Heroic and Lutris? Compare Epic, GOG, Battle.net, Wine setup and Steam Deck shortcuts, then see how to keep games from both in one library."
eyebrow: Linux game launchers
headline: "Heroic vs Lutris on Linux and Steam Deck"
lead: "Start with Heroic for a library of Epic, GOG or Amazon games. Look at Lutris first for an older Windows game that needs a specific installer. You can keep both."
navLabel: Heroic vs Lutris
summary: "Choose by store, installer and how you want to play on Steam Deck. See how to keep your existing setups."
order: 4
updated: 2026-12-31
og: /og/heroic-vs-lutris.jpg
hero: ../../../assets/screenshots/library-grid.webp
heroAlt: "Heronite showing a combined library of PC games in a cover grid."
related:
  - /compare/heroic/
  - /compare/lutris/
  - /guides/steam-deck/
---

## Which launcher fits the games I own?

| What you want to do | Where to start | Why |
| --- | --- | --- |
| Install a free game you claimed on Epic | Heroic | Sign in and install from the store library. |
| Play a GOG release with a native Linux build | Heroic | Check the Linux and Windows builds before choosing one. |
| Set up an old Windows game from a disc or standalone installer | Lutris | Look for an installer for your edition and check the steps it automates. |
| Run a game that needs a particular emulator or engine | Lutris | Choose the runner that matches the game. |
| Keep a working setup and browse both libraries with a controller | Heronite | Import the existing entries and open console mode. |

[Heroic](https://heroicgameslauncher.com/) runs on Linux, Windows and macOS. [Lutris](https://lutris.net/about/) is built for Linux. Both can run Windows games through Wine. Compatibility depends on the specific release, its dependencies and any anti-cheat requirements.

## Epic and GOG, or a separate launcher like Battle.net?

Suppose you own a game on Epic and a second copy on GOG. In Heroic, open the store you bought the edition from and check its available builds and cloud save support. Two editions of the same game can store progress in different places.

For Battle.net, look up the store app in the [Lutris installer catalogue](https://lutris.net/games/battlenet/). The store app handles game installation and updates. Heronite also has a [Battle.net setup for Linux](/guides/battle-net-on-linux/) that keeps the launcher in a separate Wine prefix.

## What changes on Steam Deck?

For one favourite game, a shortcut in Steam lets you launch it from Gaming Mode. For a large rotating library, a single launcher entry keeps the Steam library tidy. Try the game once in Desktop Mode first, where it is easier to finish the first sign-in and see error messages.

If the game runs in Desktop Mode but not from the shortcut, check what the shortcut launches before changing Proton. A shortcut to a native Linux launcher should start that launcher directly. Select the compatibility layer for the Windows game inside it.

## Can I keep games from both launchers?

Yes. In Heronite on Linux, go to **Settings → Connected apps → Other launchers**. Turn on **Bring its games in** for Heroic and Lutris. First check one game from each library. For example, open an Epic game already installed by Heroic, then a Lutris game with a custom runner.

Lutris still launches its imported entries, so leave it installed. The import does not copy the game files or replace the installer scripts. See exactly [what carries over from Heroic](/compare/heroic/) and [what stays in Lutris](/compare/lutris/). For a controller, follow the [Steam Deck setup](/guides/steam-deck/).
