---
title: "Desktop Themes for Heronite: Install or Make Your Own"
description: "Preview six free desktop themes for Heronite, including Circuit, Folio and Vista. Choose a palette, install a theme or build your own for Linux and Windows."
eyebrow: Add-ons
headline: "Desktop *themes* for Heronite"
lead: "A desktop theme changes Heronite's colours, fonts and icons, and can lay out the window, the game page and the covers its own way. It is text and pictures: nothing in it runs."
navLabel: Desktop themes
summary: "Colours, fonts, icons and layouts for the desktop app. Install one from Heronite's list, a file or a repository."
order: 1
hero: ../../../assets/screenshots/theme-circuit.webp
heroAlt: "Circuit · A compact poster grid with pixel icons and playback controls along the bottom."
og: /og/desktop-themes.jpg
updated: 2026-12-31
highlights:
  - title: Three ways to install
    text: From Heronite's list, from a file or from a public repository.
  - title: More than colours
    text: Fonts, icons, a background and layouts for the window, game page and covers.
  - title: Variants and options
    text: Pick a theme's colour sets and switches in Customize.
  - title: Nothing runs
    text: A theme is text and pictures, checked before it installs.
faq:
  - q: Can a desktop theme change console mode?
    a: No. Console mode has its own themes, made in Settings. See [Console mode themes](/addons/console-themes/).
  - q: How do I go back to Heronite's own look?
    a: Open ☰ → Add-ons → Themes and choose **Use default theme**. Removing a theme also brings Heronite's own look back.
  - q: What if a theme makes Heronite close?
    a: Heronite turns that theme off on the next start, so you are never locked out. Safe mode starts with desktop themes off.
  - q: Does a theme work on Linux and Windows?
    a: Yes. A theme is the same folder of files on both systems.
related:
  - /addons/console-themes/
  - /addons/make-and-share/
  - /features/game-library/
---

## How do I install a desktop theme?

Open **☰ → Add-ons → Themes**. There are three ways in:

- **Get more themes** lists the themes in Heronite's list, with a preview of each. These passed a review, and Heronite checks each package against the list before it installs.
- **Install from a file…** takes a `.heronite-theme` file someone sent you.
- **From a repository…** takes the address of a public repository on GitHub, GitLab, Codeberg or Bitbucket. If the repository holds several themes, paste the address of the theme's folder, like `…/tree/main/my-theme`.

Before anything is installed, Heronite shows the theme, where it comes from and what it changes. Choose **Install and apply** to use it at once, or **Install only**.

## Which themes come from Heronite?

All six [official themes](https://github.com/RafaelGoulartB/heronite-addons-official/tree/main/themes/desktop) are free under the MIT licence. Each adapts to the window and offers three palettes. Game artwork belongs to the respective publishers.

### Circuit

A compact poster grid with pixel icons and playback controls along the bottom.

### Folio

Framed covers on paper or walnut, with a list of games beside the selected title.

![Folio · Black Myth: Wukong](../../../assets/screenshots/theme-folio.webp)

### Vista

Edge-to-edge game art with a narrow strip of covers on the right.

![Vista · No Man’s Sky](../../../assets/screenshots/theme-vista.webp)

### Bento Grid

A flexible grid with the cover, artwork and play history in separate tiles.

![Bento Grid · Hades II](../../../assets/screenshots/theme-bento-grid.webp)

### Classic Client

A panoramic banner above a dedicated Play bar, with your library down the left.

![Classic Client · Lies of P](../../../assets/screenshots/theme-classic-client.webp)

### Frosted Glass

Translucent panels that take their colours from the game’s artwork.

![Frosted Glass · Dave the Diver](../../../assets/screenshots/theme-frosted-glass.webp)

## What can a theme change?

- **Colours**, for the dark scheme, the light one or both. When a theme has only one, it shows in that one.
- **Variants** (other colour sets) and **options** (switches and choices), which you pick in **Customize**.
- **Fonts**, **icons** and a **background picture**.
- **Layouts** for the window, the game page (Focus view), the covers and the game panel that opens in the grid. A theme without layouts keeps Heronite's own layout with its colours.
- **A recommended look** for the covers: corners, density and what shows on them. **Apply theme's recommended look** sets it; your own choices stay until you do.

## Is a desktop theme safe?

Yes. A theme is a folder of text files and pictures, and Heronite only reads it. It cannot run code, reach the network or read your files.

Heronite checks every package before it installs it: its files and sizes, that its layouts use only known elements, and that its pictures, fonts and icons hold nothing else. If a colour would make text hard to read, Heronite shifts it.

A theme from Heronite's list is pinned to its files by SHA-256: a file that changed after the review is refused. A theme from a file or a repository installs too, and Heronite tells you that nobody checked it.

## How do I make a desktop theme?

You need a text editor and Heronite. Two commands start a theme and open Heronite drawing it:

```sh
heronite-rs theme new my-theme --name "My Theme" --author "Your name"
heronite-rs --theme-dev my-theme
```

Each time you save a file in `my-theme/`, the window updates. You can also link the folder from **☰ → Add-ons → Themes → Link folder…**. On Flatpak, write `flatpak run app.heronite.Heronite` in place of `heronite-rs`.

Colours go in `theme.toml`:

```toml
[palette.dark]
page = "#1b2838"     # the window background
panel = "#171d25"    # side panels and the header
text = "#dcdedf"
accent = "#66c0f4"   # links, selection, highlights
```

When it looks right, check it and pack it into one file:

```sh
heronite-rs theme check my-theme   # lists anything wrong
heronite-rs theme pack my-theme    # writes my-theme-0.1.0.heronite-theme
```

The [theme guide](https://github.com/RafaelGoulartB/Heronite/blob/main/docs/extension/themes.md) covers every key, the layout files and the limits. To put your theme in Heronite's list, read [Make and share an add-on](/addons/make-and-share/).
