---
title: "Importar juegos de RecompLauncher y Quiver | Heronite"
description: "Importa juegos de RecompLauncher y Quiver Launcher sin reinstalarlos. Conserva tus partidas y horas de juego y decide quién gestiona las actualizaciones."
eyebrow: "RecompLauncher + Quiver"
headline: "Cómo importar juegos de *RecompLauncher y Quiver*"
lead: "Heronite puede abrir los juegos ya instalados en este PC desde sus carpetas actuales. Tus archivos y partidas se quedan donde están. Tú decides cuándo pasar las actualizaciones a Heronite."
navLabel: "Importar de RecompLauncher y Quiver"
summary: "Añade instalaciones existentes y horas de juego a la Colección sin mover carpetas."
order: 8.5
hero: "../../../assets/screenshots/import-recomps-es.webp"
heroAlt: "Paleta de comandos de Heronite con Importar recomps seleccionado para juegos de RecompLauncher o Quiver Launcher."
og: "/og/import-recomps.jpg"
related: ["/features/recomp-launcher/", "/features/play-time-tracking/", "/features/game-library/"]
updated: 2026-12-26
---

## Añadir los juegos instalados a la Colección

1. En el PC donde juegas, [abre Heronite](/es/download/) y pulsa <kbd>Ctrl</kbd> <kbd>K</kbd>. Escribe **Importar recomps** y pulsa <kbd>Enter</kbd>.
2. Revisa las instalaciones detectadas. Desmarca los juegos que quieras dejar fuera.
3. Comprueba la cantidad del botón **Importar** y confirma. Abre un juego en la **Colección** para comprobar que encuentra tu partida guardada.

Si aún no has instalado el port, usa [Explorar recomps](/es/features/recomp-launcher/) para buscar en ambos catálogos.

## ¿Qué datos de tiempo de juego se transfieren?

| Origen | Qué puede importar Heronite |
|---|---|
| RecompLauncher | Tiempo total, fecha de la última partida y sesiones individuales registradas |
| Quiver Launcher | Tiempo total y fecha de la última partida, sin reconstruir las sesiones individuales |

Heronite lee los registros disponibles en la biblioteca local. Por eso un juego importado de Quiver puede mostrar más horas en total que la suma de las sesiones de su [cronología](/es/features/play-time-tracking/).

## ¿Qué launcher debe actualizar el juego?

Después de importar, puedes seguir actualizando desde el launcher original. Heronite detecta los cambios. **La primera vez que actualices ese juego desde Heronite, este pasará a gestionar su carpeta.** A partir de entonces, usa Heronite para actualizar ese título. Puedes decidirlo para cada juego por separado.

La importación no crea una copia de seguridad. Conserva la carpeta original y [haz una copia de tus partidas](/es/features/saves-and-backups/) antes de borrar archivos o eliminar una instalación.

## ¿Por qué aparece «Nada que importar»?

- Comprueba que el juego esté instalado en este PC. No basta con que aparezca en el catálogo.
- Inícialo desde el launcher original. Si moviste la carpeta, revisa la ruta del ejecutable.
- Búscalo en la Colección. Heronite omite los juegos que ya se abren con el mismo ejecutable.
- Las instalaciones de Quiver que usan un instalador de Windows o siguen en configuración pueden quedar fuera. Si el programa funciona, puedes [añadir el ejecutable a mano](/es/features/game-library/). Esta opción no importa el historial del otro launcher.
- Si añadiste un repositorio de GitHub directamente en Quiver, Heronite solo reconoce el proyecto si figura en al menos uno de los dos catálogos.
