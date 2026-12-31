---
title: "¿Heroic o Lutris en Linux y Steam Deck? | Heronite"
description: "Compara Heroic y Lutris para jugar a títulos de Epic, GOG y Battle.net en Linux y Steam Deck. Elige según tu biblioteca y aprende a combinar ambos."
eyebrow: Lanzadores para Linux
headline: "¿Heroic o Lutris en Linux y Steam Deck?"
lead: "Empieza con Heroic para los juegos que canjeaste en Epic, GOG o Amazon. Para un juego antiguo de Windows que requiere un instalador concreto, busca primero en Lutris. Puedes conservar los dos."
navLabel: ¿Heroic o Lutris?
summary: "Elige según la tienda, el instalador y cómo juegas en Steam Deck. Conserva la configuración que ya te funciona."
order: 4
updated: 2026-12-31
og: /og/heroic-vs-lutris.jpg
hero: ../../../assets/screenshots/library-grid.webp
heroAlt: "Biblioteca de Heronite con juegos de PC reunidos en una cuadrícula de carátulas."
related:
  - /compare/heroic/
  - /compare/lutris/
  - /guides/steam-deck/
---

## ¿Qué lanzador encaja con mis juegos?

| Qué quieres hacer | Por dónde empezar | Motivo |
| --- | --- | --- |
| Instalar un juego gratis que canjeaste en Epic | Heroic | Inicia sesión e instala desde la biblioteca de la tienda. |
| Jugar a una edición de GOG con versión nativa para Linux | Heroic | Comprueba las versiones para Linux y Windows antes de elegir. |
| Instalar un juego antiguo de Windows con disco o instalador propio | Lutris | Busca el instalador de tu edición y revisa qué pasos automatiza. |
| Usar un emulador o motor específico | Lutris | Elige el programa que ejecuta el juego, llamado runner. |
| Conservar la configuración y recorrer ambas bibliotecas con mando | Heronite | Importa los juegos y abre el modo consola. |

[Heroic](https://heroicgameslauncher.com/) funciona en Linux, Windows y macOS. [Lutris](https://lutris.net/about/) se centra en Linux. Ambos ejecutan juegos de Windows con Wine. La compatibilidad depende de la edición, sus dependencias y el sistema antitrampas.

## ¿Qué cambia entre Epic, GOG y Battle.net?

Si tienes el mismo juego en Epic y GOG, abre en Heroic la edición que quieras usar. Comprueba las versiones disponibles y si admite guardados en la nube. Dos ediciones del mismo juego pueden guardar el progreso en carpetas distintas.

Para Battle.net, busca la aplicación de la tienda en el [catálogo de instaladores de Lutris](https://lutris.net/games/battlenet/). Después, instala y actualiza los juegos desde la propia aplicación de Blizzard. Heronite también permite [instalar Battle.net en Linux](/es/guides/battle-net-on-linux/) en un prefijo de Wine independiente.

## ¿Cuál elijo en Steam Deck?

Si siempre vuelves al mismo juego, un acceso directo en Steam permite abrirlo desde el modo Juego. Si cambias de juego a menudo, puede resultar más cómodo añadir solo el lanzador. Haz la primera prueba en el modo Escritorio para iniciar sesión y leer cualquier mensaje de error.

Si el juego funciona en el escritorio y falla desde Steam, comprueba el destino del acceso directo antes de cambiar Proton. Si apunta a un lanzador nativo de Linux, ábrelo directamente. Elige la versión de Proton para el juego de Windows dentro del lanzador.

## ¿Puedo juntar las bibliotecas de Heroic y Lutris?

Sí. En Heronite para Linux, abre **Ajustes → Apps conectadas → Otros launchers** y activa **Importar sus juegos** para Heroic y Lutris. Prueba con un juego de cada biblioteca. Por ejemplo, abre uno de Epic instalado por Heroic y otro de Lutris con un runner específico.

Lutris sigue abriendo los juegos importados desde allí, así que déjalo instalado. Los archivos y los scripts de instalación permanecen en su ubicación original. Consulta [qué se importa de Heroic](/es/compare/heroic/) y [qué se mantiene en Lutris](/es/compare/lutris/). Para jugar con mando, sigue la [guía de Steam Deck](/es/guides/steam-deck/).
