---
title: "Emuladores y ROMs: sistemas compatibles y carpetas"
navLabel: "Emulación"
description: "Emuladores y ROMs en Heronite: emuladores compatibles, núcleos de RetroArch por defecto, carpetas de ROMs, juegos de varios discos y RetroAchievements."
section: Guides
order: 2
updated: 2026-12-24
---

Abre **Emuladores** con <kbd>Ctrl</kbd> <kbd>5</kbd>. Elige **Detectar emuladores…** para buscar instalaciones existentes o **Añadir emulador → Instalar un emulador…** para ver el catálogo. Selecciona un método disponible en tu PC.

En Linux, las opciones incluyen AppImage, Flatpak y paquetes de la distribución. En Windows, busca una versión portátil, winget o Scoop. Al actualizar o eliminar un emulador descargado por Heronite, se conservan tus partidas.

## Emuladores compatibles

| Emulador | Sistemas |
|---|---|
| RetroArch | Muchos, mediante núcleos (ver más abajo) |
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
| Azahar (o Citra) | 3DS |
| melonDS | Nintendo DS |
| DeSmuME | Nintendo DS |
| mGBA | Game Boy, Game Boy Advance |
| Xemu | Xbox |
| Xenia | Xbox 360 |
| Flycast | Dreamcast |
| MAME | Arcade |
| ScummVM | Aventuras gráficas |
| Personalizado | Cualquier otro emulador: indica el programa y sus argumentos |

## Núcleos de RetroArch

Heronite usa estos núcleos por defecto cuando RetroArch ejecuta un sistema.

| Sistema | Núcleo |
|---|---|
| NES | nestopia |
| SNES | snes9x |
| Game Boy | gambatte |
| Game Boy Advance | mgba |
| Nintendo 64 | mupen64plus_next |
| Nintendo DS | melonds |
| Mega Drive, Master System, Game Gear | genesis_plus_gx |
| Saturn | mednafen_saturn |
| Dreamcast | flycast |
| PlayStation | pcsx_rearmed |
| PSP | ppsspp |
| PC Engine | mednafen_pce_fast |
| Neo Geo Pocket | mednafen_ngp |
| WonderSwan | mednafen_wswan |
| Lynx | mednafen_lynx |
| Atari 2600 | stella |
| Arcade | fbneo |
| MAME | mame |

Instala los núcleos desde el Online Updater de RetroArch. Heronite los busca en la carpeta de núcleos de RetroArch (`~/.config/retroarch/cores` o `%APPDATA%\RetroArch\cores`), en el Flatpak y en las carpetas libretro del sistema.

## Carpetas de ROMs

Usa una subcarpeta por sistema, por ejemplo:

```
ROMs/
├── snes/
├── psx/
└── gba/
```

En el primer inicio, Heronite escanea estas carpetas si existen:

- **Linux** (en tu carpeta personal): `ROMs`, `Roms`, `roms`, `Emulation/roms`, `Games/ROMs`, `Games/Emulation/roms`, `retrodeck/roms`, `RetroDECK/roms`; y `Emulation/roms`, `roms`, `retrodeck/roms` en otros discos.
- **Windows:** `ROMs`, `Emulation\roms`, `Games\ROMs`, `Documents\ROMs` en tu carpeta de usuario; y `Emulation\roms`, `ROMs`, `Games\ROMs`, `RetroArch-Win64\roms` en la raíz de cada unidad.

Añade más carpetas en la página **Emuladores** (<kbd>Ctrl</kbd> <kbd>5</kbd>). Los escaneos omiten las carpetas `bios`, `firmware`, `saves`, `states`, `cheats`, `system`, `media` y `manuals`. Heronite lee los juegos de varios discos a partir de archivos `.m3u`, `.cue` y `.gdi`, así que cada uno aparece una sola vez.

## Continúa una partida desde un estado guardado

1. Haz clic en **Jugar** en el juego.
2. En **¿Cómo quieres jugar?**, elige un estado guardado.
3. Elige **Continuar**.

Heronite solo pregunta cuando el emulador tiene estados guardados de ese juego. Para arrancar de forma normal, elige **Empezar desde el principio**; las partidas guardadas en tarjetas de memoria se conservan.

## Muestra los logros de RetroAchievements en juegos emulados

Conecta tu cuenta de [RetroAchievements](https://retroachievements.org) en **Ajustes → Logros** para ver tus logros de los juegos emulados.
