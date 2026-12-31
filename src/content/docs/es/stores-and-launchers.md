---
title: "Tiendas y launchers: Steam, Epic, GOG y más"
navLabel: "Tiendas y launchers"
description: "Cómo funciona Heronite con Steam, Epic Games, GOG, Amazon Games, Battle.net, EA app, Ubisoft, Rockstar, Microsoft Store, Heroic, Lutris y Playnite."
section: Guides
order: 1
updated: 2026-12-31
---

Heronite reúne en una sola biblioteca tus juegos de Steam, Epic Games, GOG, Amazon Games, las apps de las tiendas y otros launchers.

## Añade tus juegos de Steam

No hace falta iniciar sesión. Heronite lee tus bibliotecas de Steam y las mantiene sincronizadas, y Steam inicia sus propios juegos.

- **Linux:** encuentra Steam en `~/.steam/steam`, `~/.local/share/Steam`, el Flatpak (`~/.var/app/com.valvesoftware.Steam/.local/share/Steam`) y el Snap (`~/snap/steam/common/.local/share/Steam`).
- **Windows:** encuentra Steam en el registro, o en `C:\Program Files (x86)\Steam`.

Si usas Steam nativo y Steam en Flatpak en el mismo PC, Heronite abre cada juego con el cliente que lo instaló. En Linux, consulta [cómo configurar MangoHud en Steam](/es/docs/mangohud/).

### Steam Web API

Para sincronizar los juegos, las horas y las fechas de la última partida sin instalar Steam, permite el acceso a los detalles de tus juegos en tu cuenta de Steam.

1. Abre **Tiendas y apps → Steam → Otros métodos**. Junto a **Steam Web API**, pulsa **Configurar**.
2. Introduce tu [SteamID64](https://store.steampowered.com/account/) y tu [clave personal de la API](https://steamcommunity.com/dev/apikey).
3. Pulsa **Verificar**, comprueba la cuenta y el número de juegos y elige **Usar la API web**.

![Opciones para sincronizar la biblioteca de Steam, incluida la Steam Web API.](../../../assets/screenshots/steam-library-source.webp)

Aún necesitas el cliente de Steam para instalar y abrir los juegos.

### Ejecuta un trainer con un juego de Steam (Windows)

1. Abre **Ajustes del juego → Inicio** en ese juego.
2. En **Programas junto al juego**, haz clic en **Añadir programa** y elige el trainer.
3. Juega desde Heronite.

Heronite cierra el trainer cuando el juego termina. Los **Scripts** de la misma pestaña se ejecutan antes de que empiece el juego y después de que se cierre. Un juego iniciado desde el propio Steam no ejecuta ninguna de las dos cosas.

Desactiva una entrada en **Programas junto al juego** para que no se inicie. La entrada y su retraso se conservan hasta que vuelvas a activarla.

## Inicia sesión en Epic Games, GOG y Amazon Games

1. Abre **Tiendas** (<kbd>Ctrl</kbd> <kbd>4</kbd>).
2. Elige **Epic Games**, **GOG** o **Amazon Games**.
3. Haz clic en **Iniciar sesión**. Se abre una pequeña ventana con la página de la propia tienda (WebKitGTK en Linux, WebView2 en Windows).
4. Inicia sesión ahí.

Si la ventana de inicio de sesión no se abre, usa **O inicia sesión con tu navegador** en esa misma página y pega el código que te dé.

1. Haz clic en **Abrir en el navegador** e inicia sesión.
2. Copia la dirección o el código que aparece al final.
3. Pégalo en **2. Pega el código** y haz clic en **Iniciar sesión**.

**Descargas.** Una cola de descargas instala, actualiza y repara juegos. También puede moverlos, importarlos o desinstalarlos. Las descargas se pausan cuando no tienes conexión, Heronite reintenta las que fallan y busca actualizaciones de los juegos cada 3 horas.

**Herramientas de las tiendas.** Heronite descarga las mismas herramientas de código abierto que Heroic:

| Tienda | Herramienta |
|---|---|
| Epic Games | [legendary](https://github.com/derrod/legendary) |
| GOG | [gogdl](https://github.com/Heroic-Games-Launcher/heroic-gogdl) |
| Amazon Games | [nile](https://github.com/imLinguin/nile) |

**Juegos que ya tenías instalados (Windows).** Heronite importa los juegos instalados con el Epic Games Launcher, GOG Galaxy o la app de Amazon Games, sin volver a descargarlos.

En Windows, abre **Tiendas y apps → Epic Games** y elige entre Legendary y Epic Games Launcher para nuevas instalaciones. Heronite reconoce los juegos de ambas versiones del lanzador de Epic. Los juegos instalados solo con Legendary se siguen abriendo con él.

## Usa Battle.net, EA app, Ubisoft Connect y Rockstar Games

En Linux, Heronite instala cada app de tienda en su propio prefijo de Wine (una carpeta que funciona como un Windows solo para esa app), `~/Games/Heronite/Prefixes/<tienda>`. En Windows, la app de la tienda se ejecuta directamente, sin Wine.

1. Abre **Tiendas** (<kbd>Ctrl</kbd> <kbd>4</kbd>) y elige la app de la tienda.
2. Haz clic en **Instalar** con el nombre de la app, como **Instalar Battle.net**. Heronite descarga el instalador oficial y lo ejecuta. En Linux instala la app con tu Proton por defecto, lo que tarda unos 5 minutos. En Windows, puede que Windows te pida permiso.
3. Haz clic en **Abrir** con el nombre de la app e inicia sesión ahí.
4. Instala juegos en la app de la tienda. Aparecen en tu biblioteca y se inician desde ella.

En Windows, Heronite usa la app de la tienda si ya está instalada.

## Añade juegos de Microsoft Store y PC Game Pass (Windows)

Heronite encuentra los juegos instalados con la app de Xbox o Microsoft Store, comprados o de PC Game Pass. Heronite los añade a tu biblioteca. No hay inicio de sesión: instálalos y actualízalos en la app de Xbox, y Heronite los inicia y cuenta su tiempo de juego.

Heronite los lee unos segundos después de abrirse y cada diez minutos. Para leerlos ahora, haz clic en **Leer juegos ahora** en **Tiendas → Xbox**, o en el botón de actualizar de la Colección. Desinstala estos juegos en la app de Xbox.

## Importa juegos de Heroic, Lutris, Bottles, Faugus y Playnite

Activa un launcher en **Ajustes → Apps conectadas → Otros launchers** con **Importar sus juegos**. Heronite mantiene luego sus juegos sincronizados. En Linux, cada launcher puede ser una instalación normal o un Flatpak:

| Launcher | Qué importa Heronite |
|---|---|
| Heroic (Linux) | Los juegos que añadiste a mano y tus juegos instalados de Epic, GOG y Amazon |
| Lutris (Linux) | Juegos de su biblioteca (`pga.db`) |
| Bottles (Linux) | Los programas de cada bottle |
| Faugus (Linux) | Juegos de su lista |
| Playnite (Windows) | Juegos instalados o sin instalar, valoraciones, imágenes y sesiones de Game Activity |

Cierra Playnite antes de activar su importación: mientras está abierto, mantiene su biblioteca bloqueada y Heronite no lee nada. Los juegos de Playnite se siguen abriendo a través de Playnite.

Heronite omite sus juegos de Steam, porque la importación de Steam ya los añade; así nada aparece dos veces. Solo lee los archivos de los otros launchers, así que siguen funcionando.

En Windows, activa **GOG Galaxy** para importar la biblioteca local de Galaxy 2 con imágenes, tiempo de juego, valoraciones y etiquetas. Puedes incluir por separado los juegos sin instalar y los de plataformas vinculadas.

En Linux y Windows también puedes [importar una copia ZIP de Playnite 10](/es/compare/playnite/) sin tener Playnite instalado.

## Añade los juegos que ya tienes

Pulsa <kbd>Ctrl</kbd> <kbd>N</kbd> para añadir un programa, o elige **Añadir desde una carpeta** en el menú ☰ para añadir todos los juegos de una carpeta: programas de Windows y, en Linux, AppImages, scripts de inicio y programas de Linux.

## itch.io

En **Tiendas → itch.io**, inicia sesión en el navegador o con una clave de API. [Instala juegos de itch.io con butler](/es/guides/itch-io-games/) desde la Colección.
