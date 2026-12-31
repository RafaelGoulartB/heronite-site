---
title: "Game Launcher with Controller Support for PC and Steam Deck | Heronite"
description: "Play your library from the couch with a controller. Console mode has nine layouts, seven themes and an on-screen keyboard. Free on Linux and Windows."
eyebrow: Console mode
headline: "A game launcher for the couch, TV and Steam Deck"
lead: "Console mode plays your whole library with a controller and no mouse, on Linux and Windows. It has an on-screen keyboard and, on Linux, an in-game overlay."
navLabel: Console mode
summary: "A controller-first mode for the couch or a TV, with nine layouts, seven themes you can change and share, and an in-game overlay."
order: 5
hero: ../../../assets/screenshots/console-carousel.webp
heroAlt: "Heronite's console mode: a carousel of the games in progress with Control in focus between Brotato and Crash Team Racing, its store, play time and status underneath, and tabs for All, Installed, Favourites and Playing."
og: /og/console-mode.jpg
updated: 2026-12-31
highlights:
  - title: Built for a controller
    text: The D-pad moves, A confirms, B goes back and LB and RB switch tabs.
  - title: Nine layouts, seven themes
    text: Give each of up to four tabs its own layout.
  - title: Share your theme
    text: Send a theme as a single file that imports on any PC.
  - title: Light when it is off
    text: Nothing loads until you turn it on.
faq:
  - q: Is Heronite a Steam Big Picture mode alternative?
    a: Yes. It puts games from every store, emulators and your own programs in one controller-friendly interface, on Linux and Windows.
  - q: Does console mode work with PlayStation and Nintendo controllers?
    a: Yes. The button hints show Xbox, PlayStation, Nintendo or Steam Deck pictures to match your controller.
  - q: Does console mode work with a keyboard?
    a: Yes. Arrow keys move, `Enter` confirms and `Esc` goes back. See [Console mode](/docs/console-mode/#keyboard).
  - q: Does console mode make Heronite heavier?
    a: No. It is part of the same native Rust app and loads only when you turn it on.
related:
  - /guides/steam-deck/
  - /features/game-library/
  - /features/play-time-tracking/
---

## How do I turn on console mode?

- Open it from the command palette (<kbd>Ctrl</kbd> <kbd>K</kbd>) or the ☰ menu.
- Start Heronite with the `--console` option, for example in a Steam shortcut or a gaming session.
- In **Settings → Console mode**, choose off, ask or on to open it at startup or when a controller connects.

For a living room PC, connect your controller and test library navigation before launching a game. If the controller works in the menu but stops responding in the game, check the game's own controller support and button mapping. On Steam Deck, you can also [create a separate Steam shortcut](/guides/add-non-steam-games/) for each game to give it its own Steam Input layout.

## Controller profiles on Linux

Go to **Settings → Controller → Controller profiles → Manage**. With [InputPlumber](https://github.com/RafaelGoulartB/Heronite/blob/v2.5.0/docs/CONTROLLERS.md), you can choose which controller games see, remap buttons, test sticks and triggers and switch layouts per game. If one press registers twice, check whether Steam Input or another mapper is also active.

## What do the controller buttons do?

The hints at the bottom of each page match your controller, with Xbox, PlayStation, Nintendo or Steam Deck button pictures. For the Nintendo layout, swap A and B in the theme's controls.

| Controller | Action |
|---|---|
| A (south) | Confirm |
| B (east) | Back |
| X, Y | Actions shown on screen |
| LB / RB | Switch tabs |
| D-pad, left stick | Move |
| Right stick | Scroll |
| Start or Guide | Menu |

With no gamepad, the keyboard acts as one:

| Key | Acts as |
|---|---|
| Arrows | Move |
| <kbd>Enter</kbd> or <kbd>Space</kbd> | A |
| <kbd>Esc</kbd> or <kbd>Backspace</kbd> | B |
| <kbd>X</kbd>, <kbd>Y</kbd> | X, Y |
| <kbd>Q</kbd> / <kbd>E</kbd> | LB / RB |
| <kbd>PgUp</kbd> / <kbd>PgDn</kbd> | Scroll |
| <kbd>M</kbd> or <kbd>F1</kbd> | Start (menu) |
| <kbd>Tab</kbd> | Select |

## How do I browse and play games from the sofa?

The first tab is usually **Home**. It shows the game you will continue over its art, with shelves like *Continue playing* and *Favourites*. Press A for its page, X to play and Y to search.

![Heronite console mode Library tab showing a grid of game covers with Show, Sort, Status and Search filters at the top and button hints for Details, Install, Search, Home and Menu at the bottom.](../../../assets/screenshots/console-library.webp)

*The Library tab lists your whole [Collection](/features/game-library/) as covers.*

A game's page has these rows:

- **Play**, **Status**, **Favourite**, **Game settings** and **Playtime**
- **Back up saves**, with [Ludusavi](/features/saves-and-backups/) installed

Details such as score, developer and last played sit to the right.

![Heronite console game page for ELDEN RING with a list of Play, Status, Favourite, Game settings, Playtime and Back up saves (Ludusavi), and a details panel with score, developer, last played and features.](../../../assets/screenshots/console-game.webp)

*ELDEN RING's game page in console mode.*

The top bar shows network and Bluetooth status, computer battery and controller charge when available. To find a file on another drive, open the file picker and select that drive.

## Worlds

Pick **Worlds** as your theme or use it on just one tab. Press LT or RT to switch between systems and genres. Choose a system first, then narrow the list by genre, or go the other way around. Each tab can have its own shelves.

![Worlds in console mode with PlayStation 4 selected and a list of systems.](../../../assets/screenshots/console-worlds.webp)

## Which layouts and tabs does console mode have?

Console mode has up to **four tabs**, each with its own layout and its own games. The layouts are:

- Shelves
- Spotlight
- Cinema
- Dashboard
- Grid
- Wheel
- Carousel
- Series X
- Worlds

A tab shows all games, only installed ones or only favourites, or filters by one status, store or platform.

## How do I change the look of console mode?

Choose one of seven themes (**Minimal**, **Worlds**, **Cinema**, **Pulse**, **Arcade**, **Hub**, **Living room**). Then change any of these live or in **Settings → Console mode**:

- Covers, tile shape and size
- Background: the game's art, a blurred cover, screenshots or a picture of your own
- Accent colour, fonts, interface size and the clock
- Button pictures
- The menu (sidebar, grid, dock or rail) and the game pages

### How do I share a theme?

Export your theme to a `.heronite-theme.json` file and import it on any PC. A background picture goes inside the file. Post yours in [Discussions](https://github.com/RafaelGoulartB/Heronite/discussions). The [theme format](/docs/console-theme-format/) lists every field; all are optional.

To install themes others made, or to put yours in the app for everyone, see [Console mode themes](/addons/console-themes/).

## Screen saver for OLED TVs

Choose a slideshow or dim the screen after 1 to 60 minutes of inactivity. The clock moves when the picture changes.

## Can I type without a keyboard?

Yes. Console mode has an **on-screen keyboard** and a **Power menu**. The Menu button opens the main menu from any page.

## How do I start console mode from Steam Deck Gaming Mode?

1. In Desktop Mode, download `Heronite-x86_64.AppImage` and make it executable.
2. In Steam, choose **Add a Game**, then **Add a Non-Steam Game**, and select the AppImage.
3. In Heronite's **Properties**, type `--console` in **Launch Options**.
4. Return to Gaming Mode and start Heronite from your library.

The [Steam Deck guide](/guides/steam-deck/) has every step in detail.

## How do I use the in-game overlay and Replay (beta, Linux)?

Turn the overlay on in **Settings → Overlay**. The Guide button then opens a panel over the game. It sets volume, microphone and FPS limit, and takes screenshots and journal notes.

| Buttons | Action |
|---|---|
| Guide | Open or close the panel (<kbd>Super</kbd> <kbd>G</kbd> on the keyboard) |
| Guide + RB | Screenshot |
| Guide + ↑ / ↓ | Volume |
| Guide + Y | Mark a moment |
| Guide + X | Save the replay |

**Replay** is off by default; turn it on in **Settings → Replay**. It keeps the last seconds of play, recorded on the GPU by [gpu-screen-recorder](https://git.dec05eba.com/gpu-screen-recorder/about/).

In the overlay, adjust the volume of the game, voice chat, media and microphone separately. On Linux you can record each channel as a named audio track in a replay.

The overlay needs a Wayland session whose compositor supports layer-shell, such as KDE Plasma, Hyprland or Sway. It does not work on GNOME or X11.

Next: [Console mode docs](/docs/console-mode/).
