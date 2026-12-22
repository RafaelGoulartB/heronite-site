---
title: "How to Add Epic and GOG Games to Steam on PC and Steam Deck"
description: "Add an installed Epic or GOG game to Steam as a non-Steam shortcut. Launch it from Gaming Mode on Steam Deck and fix missing entries or broken shortcuts."
eyebrow: Steam guide
headline: "How to add Epic and GOG games to Steam"
lead: "In Heronite, open the actions menu for an installed game and choose Add to Steam. This creates a shortcut to your existing copy. The game stays with the store where you bought it."
navLabel: Add non-Steam games to Steam
summary: "Launch individual Epic and GOG games from Steam on Linux, Windows and Steam Deck, with the settings you already use."
order: 10
updated: 2026-12-22
hero: ../../../assets/screenshots/tour-focus.webp
heroAlt: "A game selected in Heronite’s Focus view with the Play button and game actions below the cover."
og: /og/add-non-steam-games.jpg
related:
  - /guides/steam-deck/
  - /features/play-time-tracking/
  - /features/saves-and-backups/
---

## Add a game to your Steam library

1. Open Steam on the device and sign in to the account you use to play.
2. In Heronite, open **Stores** and connect [Epic Games](/guides/epic-games-on-linux/) or [GOG](/guides/gog-on-linux/). Install the game if needed. Launch it once from Heronite, finish any first-run setup, then quit the game.
3. Open the installed game's actions in Heronite and choose **Add to Steam**. If Heronite asks you to close Steam, exit the Steam client completely and repeat this step.
4. Open Steam again. Search the library for the game's title and press **Play**.

For example, if you own a game on both Epic and Steam, start from the Epic entry in Heronite to make a shortcut for that copy. Check which edition you opened before continuing a save.

## What if I have a standalone game?

If all you need is a shortcut to a local program, Steam has a built-in option. Open **Games → Add a Non-Steam Game to My Library** and browse to the program. See [Steam's shortcut instructions](https://help.steampowered.com/en/faqs/view/4B8B-9697-2338-40EC).

If the game already works with a specific Wine prefix in Heronite, use **Add to Steam** from that entry instead. The shortcut starts Heronite with the game's identifier, so you keep the [per-game Wine settings](/features/wine-and-proton/) you tested.

## On Steam Deck, should I add the game or Heronite?

Create individual shortcuts in Desktop Mode, then switch back to Gaming Mode and look in the non-Steam section of your library. This works well for a few favourites.

For a larger collection, [add Heronite itself to Steam](/guides/steam-deck/) with the launch option `--console`. That gives you a single entry for browsing every store with the controller.

## Why is the shortcut missing or failing to launch?

- **Missing from Steam.** Restart Steam and clear library filters. Check that you are signed in on the device where you created the shortcut.
- **Heronite moved.** On Linux, shortcuts point to the AppImage file. Put it in a permanent folder before creating shortcuts. After moving it, use **Remove from Steam** in Heronite and add the game again.
- **The game asks for a login.** Launch it in Heronite and complete the original store's sign-in first. On Deck, do this in Desktop Mode.
- **Progress is missing.** A shortcut does not grant a Steam license or enable Steam Cloud. Check the original store's [cloud saves and local backups](/features/saves-and-backups/) before starting a new save.

To undo the change, choose **Remove from Steam** in the game's actions. This removes the shortcut and leaves the installed game in place.
