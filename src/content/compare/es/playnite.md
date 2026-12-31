---
title: "Alternativa a Playnite para Linux: Heronite vs Playnite"
description: "Alternativa a Playnite para Linux: Heronite es un lanzador gratuito y de código abierto para Linux y Windows. Compáralos y mira cuándo gana Playnite."
eyebrow: Comparativa
headline: "Heronite vs Playnite"
lead: "Heronite es una alternativa a Playnite que funciona en Linux además de en Windows, y ejecuta juegos de Windows en Linux con Wine o Proton. Playnite es solo para Windows, con complementos y temas."
navLabel: Heronite vs Playnite
summary: "Heronite vs Playnite: cuál conviene a quien juega en Linux, a quien juega en Windows y a quien busca una alternativa a Playnite."
order: 1
hero: ../../../assets/screenshots/collection.webp
heroAlt: "La Colección de Heronite: portadas de juegos agrupadas en Jugando y En curso con el tiempo de juego debajo, y ELDEN RING abierto con su portada, el botón Jugar, los detalles y una línea de tiempo de sesiones de juego."
og: /og/playnite.jpg
updated: 2026-12-31
highlights:
  - title: "Importa desde Playnite"
    text: Importa juegos, valoraciones, imágenes y sesiones de Game Activity en Windows.
  - title: "Wine y Proton integrados"
    text: "En Linux, elige una versión de Wine o Proton para cada juego."
  - title: "Encuentra todo rápido"
    text: "Ctrl+K abre cualquier juego, página o acción."
  - title: "Vistas guardadas"
    text: "Guarda filtros y orden como presets, por ejemplo Jugando ahora, Backlog o Finalizado."
faq:
  - q: "¿Qué lanzador puedo usar en lugar de Playnite en Linux?"
    a: "Heronite, que reúne tus tiendas, emuladores y tus propios juegos en una biblioteca. Heroic y Lutris también funcionan en Linux."
  - q: "¿Heronite tiene complementos y temas como Playnite?"
    a: Sí. Heronite tiene sus propias [extensiones y temas](/addons/). Los complementos de Playnite necesitan una versión para Heronite.
  - q: "¿Heronite funciona en la Steam Deck?"
    a: "Sí. Funciona como AppImage en el modo escritorio de SteamOS, y en el Modo Juego como juego que no es de Steam. Mira la [guía de la Steam Deck](/guides/steam-deck/)."
related:
  - /features/stores/
  - /features/emulation/
  - /compare/heroic/
---

## Heronite vs Playnite: comparativa de funciones

| | Heronite | Playnite |
|---|---|---|
| Plataformas | Linux y Windows 10/11 | Windows 10/11 |
| Licencia | GPL-3.0 | MIT |
| Hecho con | Rust, renderizado en la GPU, sin navegador incluido | C# y WPF |
| Biblioteca de Steam | Sí, sin iniciar sesión | Sí |
| Epic y GOG | Sí | Sí |
| Battle.net, EA app, Ubisoft Connect | Sí, con Wine en Linux | Sí |
| Emulación | Sí | Sí |
| Registro del tiempo de juego | Estadísticas y un diario | Sí |
| Modo consola | Sí, con temas | Sí, modo pantalla completa |
| Complementos | [Extensiones de Heronite](/es/addons/extensions/) | Plugins y scripts |
| Temas | Escritorio y modo consola | Sí |
| Ejecuta juegos de Windows en Linux | Sí, con Wine o Proton | No aplica |
| Importar desde el otro lanzador | Sí, en Windows | No aplica |

La columna de Playnite sale de [playnite.link](https://playnite.link) y del [repositorio de Playnite](https://github.com/JosefNemec/Playnite), actualizados a noviembre de 2026.

## ¿Playnite va a llegar a Linux?

Todavía no. El README de Playnite pide Windows 10 u 11, y Playnite está hecho con WPF, un framework de Windows. Su desarrollador lo está reescribiendo desde cero para la versión 11.

En [una discusión de GitHub](https://github.com/JosefNemec/Playnite/issues/59) de noviembre de 2025, escribió que pensaba pasarse a Linux en 2026, después de Playnite 11, e intentar hacer una versión para Linux. No encontramos ninguna versión para Linux publicada a noviembre de 2026.

## ¿Qué tienen en común Heronite y Playnite?

Los dos son gratuitos y de código abierto. Los dos reúnen juegos de varias tiendas en una biblioteca, registran el tiempo de juego, admiten emuladores y tienen un modo de pantalla completa pensado para mandos.

## ¿Cuál deberías elegir?

### Elige Playnite si…

- **Dependes de complementos, scripts o un tema de la comunidad.** Playnite admite complementos, scripts de PowerShell y temas.
- **Tienes una configuración de emuladores que ya ajustaste.** El sitio de Playnite describe una variedad de emuladores de consolas, así que compara antes de mover la tuya.
- **Quieres una larga trayectoria.** Playnite es el proyecto más antiguo.

### Elige Heronite si…

- **Usas Linux, o tienes arranque dual.** Una sola app nativa funciona en los dos sistemas, y **Ajustes → Nube** mantiene la misma biblioteca en cada uno.
- **Quieres ejecutar juegos de Windows con Wine o Proton.** Elige una versión y un prefijo de Wine (una carpeta que funciona como un Windows solo para ese juego) para cada juego, con versiones del [gestor de Wine](/es/features/wine-and-proton/).
- **Quieres una app nativa en Rust.** Sin navegador incluido, y con unos 150 MB de memoria en reposo ([rendimiento](/es/features/performance/)).
- **Quieres un historial de juego.** Heronite registra cada sesión para las [estadísticas](/es/features/play-time-tracking/), una meta anual de backlog, un diario y un resumen del año.
- **Juegas a juegos emulados.** Heronite [detecta tus emuladores](/es/features/emulation/), como RetroArch, Dolphin, PCSX2 y DuckStation, y escanea tus carpetas de ROMs.
- **Quieres más fuentes en Linux.** Heronite ejecuta las apps de Battle.net, EA, Ubisoft y Rockstar, e importa juegos de Heroic, Lutris, Bottles y Faugus.

![La pantalla de inicio del modo consola de Heronite con un juego destacado grande y un estante Seguir jugando con portadas.](../../../assets/screenshots/console-home.webp)

*Inicio del modo consola: un juego destacado y un estante para seguir jugando.*

## ¿Y si paso de Windows a Linux?

Puedes importar una **copia de seguridad ZIP de Playnite 10** en Linux y Windows incluso sin tener Playnite instalado.

1. Incluye la biblioteca al crear la copia en Playnite. Comprueba que el ZIP contenga `library/games.db`. Una copia de los ajustes por sí sola no incluye juegos.
2. En Heronite, abre **Ajustes → Apps conectadas → Otros launchers**. En Playnite, pulsa **Elegir ZIP…** y abre la copia.
3. Comprueba el número de juegos, filtra los que quieras añadir y pulsa **Importar**.

![Filtros y número de juegos encontrados en la copia de Playnite.](../../../assets/screenshots/playnite-backup.webp)

El ZIP recupera los datos de la biblioteca. Copia las [partidas guardadas](/es/features/saves-and-backups/) por separado e instala los juegos en el nuevo PC.

En Linux, conecta tus tiendas en Heronite y prueba primero un juego. Para un título exclusivo de Windows, elige [Wine o Proton](/es/features/wine-and-proton/) y comprueba que la partida continúa donde la dejaste. Un acceso directo que depende de Playnite en Windows necesita otro método de inicio en Linux.

## ¿Cómo cambio de Playnite a Heronite?

En Windows, Heronite también puede importar juegos de tiendas y juegos sin instalar. La importación solo lee los archivos de Playnite.

1. **Inicia sesión en tus tiendas.** Abre **Tiendas** (<kbd>Ctrl</kbd> <kbd>4</kbd>) e inicia sesión en Epic Games, GOG y Amazon Games. Steam no necesita iniciar sesión.
2. **Importa los juegos de Playnite.** Cierra Playnite y, en **Ajustes → Apps conectadas → Otros launchers**, activa **Importar sus juegos** en Playnite. Los juegos instalados de Playnite aparecen con sus carátulas y su tiempo de juego, y se siguen iniciando con Playnite.
3. **Añade el resto de tus juegos.** Pulsa <kbd>Ctrl</kbd> <kbd>N</kbd> para añadir un programa, o elige **Añadir desde una carpeta** en el menú ☰ para añadir todos los juegos de una carpeta.
4. **Detecta tus emuladores y escanea tus carpetas de ROMs.** En la página **Emuladores** (<kbd>Ctrl</kbd> <kbd>5</kbd>), haz clic en **Detectar emuladores** y luego en **Escanear ahora**.

Heronite puede importar valoraciones, estados de finalización, imágenes y sesiones de Game Activity. Para los logros, usa la [extensión Import PA Achievements](/es/addons/extensions/) con el CSV exportado por PlayniteAchievements.

En Windows, Heronite añade los juegos instalados con el Epic Games Launcher, GOG Galaxy o la app de Amazon Games, sin descargarlos otra vez. Para los juegos de Epic que nunca jugaste en Heronite, puede traer el tiempo de juego que Epic registró.

**Siguiente:** [descarga Heronite](/es/download/) para Linux o Windows y lee [Primeros pasos](/es/docs/getting-started/).
