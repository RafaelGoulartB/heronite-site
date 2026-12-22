---
title: "Cómo añadir juegos de Epic y GOG a Steam en PC y Steam Deck"
description: "Añade tus juegos de Epic y GOG a la biblioteca de Steam. Ábrelos en el modo Juego de Steam Deck y soluciona problemas con los accesos directos."
eyebrow: Guía de Steam
headline: "Cómo añadir juegos de Epic y GOG a Steam"
lead: "En Heronite, abre el menú de acciones del juego instalado y elige Añadir a Steam. El acceso directo abre la copia que ya tienes. La licencia sigue en la tienda donde compraste el juego."
navLabel: Juegos de Epic y GOG en Steam
summary: "Abre juegos de otras tiendas desde Steam en Linux, Windows y Steam Deck con los ajustes que ya usas."
order: 10
updated: 2026-12-22
hero: ../../../assets/screenshots/tour-focus.webp
heroAlt: "Juego seleccionado en la vista Foco de Heronite con el botón Jugar y las acciones debajo de la carátula."
og: /og/add-non-steam-games.jpg
related:
  - /guides/steam-deck/
  - /features/play-time-tracking/
  - /features/saves-and-backups/
---

## ¿Cómo agrego juegos de otras tiendas a la biblioteca de Steam?

1. Abre Steam en el dispositivo en el que vas a jugar e inicia sesión.
2. En Heronite, abre **Tiendas** y conecta [Epic Games](/es/guides/epic-games-on-linux/) o [GOG](/es/guides/gog-on-linux/). Instala el juego si hace falta. Ábrelo una vez desde Heronite, termina la configuración inicial y cierra el juego.
3. En las acciones del juego instalado, elige **Añadir a Steam**. Si Heronite te pide cerrar Steam, sal del cliente por completo y repite este paso.
4. Vuelve a abrir Steam, busca el título en tu biblioteca y pulsa **Jugar**.

Si tienes el mismo título en Epic y Steam y quieres abrir la copia de Epic, crea el acceso directo desde la entrada de Epic en Heronite. Comprueba qué edición has abierto antes de continuar la partida.

## ¿Y si el juego tiene su propio ejecutable?

Para un acceso directo sencillo, abre **Juegos → Añadir un producto que no es de Steam a mi biblioteca** en Steam y busca el programa en el disco. Consulta las [instrucciones de Steam](https://help.steampowered.com/es/faqs/view/4B8B-9697-2338-40EC).

Si el juego ya funciona con un prefijo de Wine concreto en Heronite, elige **Añadir a Steam** en sus acciones. El acceso directo inicia Heronite con el identificador del juego y conserva los [ajustes de Wine](/es/features/wine-and-proton/) que probaste.

## En Steam Deck, ¿añado el juego o Heronite?

Crea los accesos directos individuales en el modo Escritorio. Vuelve al modo Juego y busca la sección de juegos ajenos a Steam en la biblioteca. Es práctico para tener a mano tus favoritos.

Para una colección grande, [añade Heronite a Steam](/es/guides/steam-deck/) con la opción de lanzamiento `--console`. Así puedes recorrer todas las tiendas con el mando desde una sola entrada.

## ¿Por qué falta el acceso directo o no se abre el juego?

- **El juego no aparece en Steam.** Reinicia Steam, borra los filtros de la biblioteca y comprueba que usas el dispositivo y la cuenta donde creaste el acceso directo.
- **Has movido el AppImage.** En Linux, el acceso directo usa la ruta del AppImage. Guárdalo en una carpeta definitiva. En Heronite, elige **Quitar de Steam** y añade el juego de nuevo.
- **El juego pide iniciar sesión.** Ábrelo en Heronite y completa el inicio de sesión en la tienda de origen. En Steam Deck, hazlo en el modo Escritorio.
- **Falta el progreso.** El acceso directo no transfiere la licencia ni activa Steam Cloud. Comprueba los [guardados en la nube de la tienda y las copias locales](/es/features/saves-and-backups/) antes de empezar otra partida.

Para deshacer el cambio, elige **Quitar de Steam** en las acciones del juego. Se elimina el acceso directo y el juego sigue instalado.
