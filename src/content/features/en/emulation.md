---
title: "Emulator Frontend and ROM Launcher for Linux | Heronite"
description: "Install emulators in Heronite for Linux and Windows. Organize ROMs by system, group game versions and discs, and track progress with RetroAchievements."
eyebrow: Emulation
headline: "Emulator frontend and ROM launcher for Linux"
lead: "Heronite brings PC and console games together on Linux and Windows. Install emulators from the app or use the ones you already have."
navLabel: Emulation
summary: "Browse 24 emulators, scan your ROM folders and organize games by system, version and disc."
order: 3
hero: ../../../assets/screenshots/emulators.webp
heroAlt: "Heronite's Emulators page with cards for PCSX2 and RPCS3, each marked Native and Ready, listing its ROM folder with Scan now and Review buttons, and buttons to detect emulators, scan a folder and add a ROM folder."
og: /og/emulation.jpg
updated: 2026-12-31
highlights:
  - title: 24 emulators in the catalog
    text: Check what is already installed before downloading another emulator.
  - title: Scans for ROMs
    text: Point it at your ROM folders and every game gets art.
  - title: Multi-disc, merged
    text: Multi-disc games show up once, not once per disc.
  - title: Achievements
    text: Connect a RetroAchievements account to see your progress for emulated games.
faq:
  - q: What is the best ROM launcher for Linux?
    a: It depends on your needs. Heronite fits if you want emulated games next to your Steam, Epic and GOG games. It is free and open source.
  - q: Is there a RetroArch frontend for Linux and Windows?
    a: Yes. Heronite finds RetroArch and its cores, and picks a default core for each system.
  - q: Does Heronite include emulators or ROMs?
    a: Heronite ships without ROMs or preinstalled emulators. Install emulators from the catalog and add your own ROMs.
  - q: Can I use an emulator that is not on the list?
    a: Yes. Add a custom emulator by giving Heronite the program and its arguments.
related:
  - /features/game-library/
  - /features/console-mode/
  - /features/stores/
---

Emulated games join the same library as your PC games, with play time and a timeline of sessions.

Looking for a native PC port of a console game? Use the [recomp launcher](/features/recomp-launcher/) to search RecompLauncher and Quiver Launcher together. Use **Emulators** for ROMs you want to play through an emulator.

## How do I set up emulation in Heronite?

1. [Download Heronite](/download/) for Linux or Windows.
2. Open the **Emulators** page (<kbd>Ctrl</kbd> <kbd>5</kbd>).
3. If you already have an emulator, choose **Detect emulators…**. Otherwise, choose **Add emulator → Install an emulator…**, pick an emulator and select an available installation method.
4. While the download runs in the background, sort your ROMs into a subfolder for each system.
5. Press **Add ROM folder**, then choose the emulator and the folder with its ROMs.

Heronite scans the folder and adds its games. **Scan all folders now** picks up games you add later.

## Which emulators does Heronite support?

The catalog lists the 24 emulators below. Installation options depend on the emulator and your operating system. You can also add a custom emulator.

| Emulator | Systems |
|---|---|
| RetroArch | Many, through cores |
| Dolphin | GameCube, Wii |
| PCSX2 | PlayStation 2 |
| DuckStation | PlayStation |
| ePSXe | PlayStation |
| PPSSPP | PSP |
| RPCS3 | PlayStation 3 |
| shadPS4 | PlayStation 4 |
| Vita3K | PlayStation Vita |
| Cemu | Wii U |
| Ryujinx | Switch |
| Eden | Switch |
| Mupen64Plus | Nintendo 64 |
| M64Py | Nintendo 64 |
| gopher64 | Nintendo 64 |
| Azahar (or Citra) | 3DS |
| melonDS | Nintendo DS |
| DeSmuME | Nintendo DS |
| mGBA | Game Boy, Game Boy Advance |
| Xemu | Xbox |
| Xenia | Xbox 360 |
| Flycast | Dreamcast |
| MAME | Arcade |
| ScummVM | Adventure games |
| Custom | Any other emulator: give the program and its arguments |

If a game will not start, see [Troubleshooting](/docs/troubleshooting/).

## Which RetroArch core does Heronite use for each system?

RetroArch plays systems through **cores**. Heronite uses this default core for each:

| System | Default core |
|---|---|
| NES | `nestopia` |
| SNES | `snes9x` |
| Game Boy | `gambatte` |
| Game Boy Advance | `mgba` |
| Nintendo 64 | `mupen64plus_next` |
| Nintendo DS | `melonds` |
| Mega Drive, Master System, Game Gear | `genesis_plus_gx` |
| Saturn | `mednafen_saturn` |
| Dreamcast | `flycast` |
| PlayStation | `pcsx_rearmed` |
| PSP | `ppsspp` |
| PC Engine | `mednafen_pce_fast` |
| Neo Geo Pocket | `mednafen_ngp` |
| WonderSwan | `mednafen_wswan` |
| Lynx | `mednafen_lynx` |
| Atari 2600 | `stella` |
| Arcade | `fbneo` |
| MAME | `mame` |

Install cores from RetroArch's **Online Updater**. Heronite looks in RetroArch's cores folder (`~/.config/retroarch/cores` on Linux, `%APPDATA%\RetroArch\cores` on Windows), the Flatpak and the system libretro folders. See [RetroArch cores](/docs/emulation/#retroarch-cores).

## Where do I put my ROMs?

Keep one subfolder per system:

```
ROMs/
├── snes/
├── psx/
└── gba/
```

On the first start, Heronite scans common ROM folders if they exist. On Linux these include `ROMs`, `Emulation/roms` and `Games/ROMs` in your home folder, plus `retrodeck/roms` for RetroDECK. On Windows they include `ROMs`, `Emulation\roms` and `Games\ROMs` in your user folder and at the top of each drive.

[ROM folders](/docs/emulation/#rom-folders) has the full list. Scans skip folders named `bios`, `firmware`, `saves`, `states`, `cheats`, `system`, `media` and `manuals`.

## How are multi-disc games and save states handled?

Games read from `.m3u`, `.cue` and `.gdi` files show up once in your library instead of once per disc. A game's page lets you continue from a **save state**, so you pick up where you left off.

Filter by system to see one console at a time. You can group ROM versions for several games at once and combine discs stored in separate folders into one library entry. Your files stay in place.

## PlayStation memory cards

Browse a PS1 memory card from DuckStation or a PS2 card from PCSX2. Select a save and export it to keep a separate copy without backing up the entire card.

![Individual saves on a PlayStation memory card.](../../../assets/screenshots/memory-cards.webp)

## Do emulated games get covers and achievements?

Yes. Every game added from a ROM folder gets art like any other game. [SteamGridDB](https://www.steamgriddb.com) covers suit emulated games well. Add its optional free key in **Settings → Metadata**, as [Metadata and art](/docs/metadata-and-art/) describes.

For achievements, connect a [RetroAchievements](https://retroachievements.org) account in Settings.

![Heronite's Collection with games grouped into Playing and On Going, and ELDEN RING open with its cover, a Play button, screenshots, details and a timeline of play sessions.](../../../assets/screenshots/collection.webp)

*A game page with art, a Play button, details and a timeline of sessions.*

## Can I play emulated games with a controller?

Yes. [Console mode](/features/console-mode/) shows your whole library, emulated games included, on a controller-first layout for the couch or a TV. Heronite records their [play time](/features/play-time-tracking/) too. On a Steam Deck, see the [Steam Deck guide](/guides/steam-deck/).

Next: add your PC games on the [Stores and launchers](/features/stores/) page.
