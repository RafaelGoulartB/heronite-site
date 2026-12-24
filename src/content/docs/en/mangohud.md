---
title: "How to show FPS and temperatures with MangoHud on Linux"
navLabel: "MangoHud"
description: "Set up MangoHud in Heronite, track FPS and CPU and GPU temperatures in games, and enable the overlay for native Steam or Steam installed via Flatpak."
section: Guides
order: 8
updated: 2026-12-24
---

MangoHud displays performance data over your game. In Heronite, you can preview the overlay on a game's artwork before you launch it.

## Install MangoHud

Open **Settings → MangoHud**. If MangoHud is missing, Heronite offers to install it through your distribution's package manager or shows you the command to run in a terminal.

If you use **Steam via Flatpak**, install the extension below as well. Steam runs in a sandbox and needs the extension even if MangoHud is already installed on your system.

```sh
flatpak install flathub org.freedesktop.Platform.VulkanLayer.MangoHud
```

## Choose what to display

Start with a preset and select frames per second (FPS). To investigate brief stutters, add frame times. You can also track CPU and GPU load and temperatures, change the colors, move the overlay and choose keyboard shortcuts.

## Enable MangoHud for Steam games

[Steam](/docs/stores-and-launchers/) uses its own launch options. Once MangoHud is installed where Steam runs, open **Game defaults → Performance → MangoHud** and turn on **Also in Steam games**. This applies the setting to all your Steam games without adding MangoHud twice to games that already use it.

If a game stops launching, turn off the same option and check that MangoHud is installed for the Steam client that launches the game.
