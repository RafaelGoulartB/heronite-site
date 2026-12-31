---
title: "Console Mode Themes for Heronite: Install and Share"
description: "Give Heronite's console mode a new look: install Green Arc or Dusk Shelves, or make your own theme in Settings with no code and share it as a single file."
eyebrow: Add-ons
headline: "Themes for *console mode*"
lead: "A console theme sets console mode's tabs and layouts, its covers, background, colours, button hints and menu. You make one in Settings, with no code, and share it as one file."
navLabel: Console themes
summary: "New looks for the TV and Steam Deck mode, made in Settings with no code. Install Green Arc, Dusk Shelves or anyone's."
order: 2
hero: ../../../assets/screenshots/console-theme-green-arc.webp
heroAlt: "Console mode with the Green Arc theme: covers in green cases on a curved arc with God of War III large in the centre over its reflection, a silver plate with its name and “12 of 25”, and coloured A, X and Y hints in a panel in the corner."
og: /og/console-themes.jpg
updated: 2026-12-31
highlights:
  - title: Made in Settings
    text: Change any option, see it at once, and save it as a theme.
  - title: One file to share
    text: A .heronite-console-theme package installs on any PC.
  - title: Switch from the couch
    text: The TV's Customize panel lists the themes you installed.
  - title: Nothing runs
    text: A console theme is settings and pictures, checked before it installs.
faq:
  - q: What is the difference between a console theme and a desktop theme?
    a: A console theme changes only console mode, the controller-first mode for the TV. A [desktop theme](/addons/desktop-themes/) changes the desktop app. They install from different places and do not affect each other.
  - q: Do I need to write JSON to make a console theme?
    a: No. **All options** in Settings → Console mode sets everything, and **Export…** writes the JSON for you. You only add a preview picture and a few details to make it a package.
  - q: Can a console theme have its own background picture?
    a: Yes. Put a WebP, PNG or JPEG in the package's `images/` folder and name it in the theme.
related:
  - /features/console-mode/
  - /addons/desktop-themes/
  - /addons/make-and-share/
---

## How do I install a console theme?

- **From Heronite's list**: open **Settings → Console mode** and choose **Get more themes**. Every theme there passed a review.
- **From a file**: drop a `.heronite-console-theme` file on **Settings → Console mode** or on the library, or choose **Install from a file…** in **Get more themes**.

Before anything is installed, Heronite shows the theme, where it comes from and what it changes. On the TV, the **Customize** panel lists the themes you installed, so you can switch from the couch.

## Which console themes come from Heronite?

Two, free under the MIT licence, in [heronite-addons-official](https://github.com/RafaelGoulartB/heronite-addons-official/tree/main/themes/console).

### Green Arc

Inspired by the Xbox 360 game library: covers in green cases on a wide arc, the centre one large over its reflection, a silver plate with its name and place, the A, B, X and Y hints in their colours in a corner panel, and a faint controller behind the games, on charcoal.

*Green Arc is in the picture at the top of this page. Xbox is a trademark of Microsoft Corporation; this theme is not made or endorsed by Microsoft.*

### Dusk Shelves

Shelves of covers over each game's own art, in the amber and plum of dusk, with a cover grid for the whole library. It is also a small, complete package, so start from it when you make your own.

![Console mode with the Dusk Shelves theme: Castlevania: Symphony of the Night's name, year, score and overview over the game's own art, above a Continue playing shelf of covers and a Favourites shelf.](../../../assets/screenshots/console-theme-dusk-shelves.webp)

*Dusk Shelves. Game art belongs to its publishers.*

## What can a console theme change?

| Part | What it sets |
|---|---|
| Tabs | 1 to 6 tabs, each with its layout and its games (all, installed, favourites, a status, a store…) |
| Shelves | The rows of covers in the Shelves, Cinema, Spotlight and Series X layouts |
| Covers | Shape, size, titles, badges, corners and focus |
| Background | The game's art, its cover, screenshots, a colour or a picture of its own, with dim and blur |
| Interface | Accent colour, colours, font, size, clock and the tab bar |
| Controls | Button hints, their style and the navigation sounds |
| Pages | The game page, the ☰ menu and the screen while a game starts |

The layouts are Shelves, Spotlight, Cinema, Dashboard, Grid, Wheel, Carousel, Series X and Worlds.

A few options exist for themes that copy a console's look: the carousel as an arc of covers with a silver name plate, the hints in a corner panel, A, B, X and Y in their classic colours, the tab's name as the page heading, and a large, faint controller behind the games. Green Arc uses all five.

## How do I make a console theme?

You do not need to write the JSON by hand.

1. Open **Settings → Console mode**, pick the theme closest to what you want and press **All options**. Every change shows at once, in the picture beside the options and on the TV.
2. Press **New theme** to save it with a name, then **Export…** on its card. That writes the whole theme as JSON.
3. Make a folder for the package:

```text
my-console-theme/
  console-theme.json   the export, with an id, name, version and licence
  preview.webp         a picture of the theme, 960 × 540
  images/              optional: its own background picture
  README.md            optional
  LICENSE              optional
```

4. Check it and pack it into one file:

```sh
heronite-rs theme check my-console-theme   # lists anything wrong
heronite-rs theme pack my-console-theme    # writes my-console-theme-1.0.0.heronite-console-theme
```

The `id` is 2 to 40 lowercase letters, digits and dashes, and never changes: updates find the theme by it. It cannot be a built-in theme's id, like `classic` or `living-room`. Raise `version` (`1.0.0`, `1.0.1`, `1.1.0`) for each release.

For its own background, put the picture in `images/` and name it in the theme:

```json
"background": { "source": "image", "image": "images/sky.webp" }
```

The [console theme guide](https://github.com/RafaelGoulartB/Heronite/blob/main/docs/extension/console-themes.md) lists every option and limit. To put your theme in Heronite's list, read [Make and share an add-on](/addons/make-and-share/).

## Is a console theme safe?

Yes. A console theme is settings and pictures, and Heronite only reads it. It cannot run code, reach the network or read your files. Before it installs one, Heronite checks its files and sizes, that its pictures are pictures, and that its id is not a built-in theme's.
