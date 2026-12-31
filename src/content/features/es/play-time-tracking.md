---
title: "Cómo ver las horas jugadas en PC dentro y fuera de Steam | Heronite"
description: "Registra el tiempo de juego de Steam, Epic, GOG y emuladores en Linux y Windows. Consulta horas por juego, sesiones, estadísticas semanales y el resumen anual."
eyebrow: Registro de tiempo de juego
headline: "Registra tu tiempo de juego, tus estadísticas y el resumen del año"
lead: "Heronite registra el tiempo de juego de cada juego que inicias desde él, de cualquier tienda, en Linux y Windows. No hace falta configurar nada ni crear una cuenta."
navLabel: Registro de tiempo de juego
summary: "Cada sesión registrada, estadísticas por semana, mes y año, una meta anual de backlog y un resumen del año que puedes compartir."
order: 6
hero: ../../../assets/screenshots/statistics.webp
heroAlt: "El Resumen de Estadísticas de Heronite de octubre de 2026: 32 h 56 min de tiempo jugado, una racha de 16 días y 61 sesiones, tarjetas de Travesías, Meta de 2026, Descubrimientos y Álbum, y un gráfico día a día de las horas por juego en distintos colores."
og: /og/play-time-tracking.jpg
updated: 2026-12-31
highlights:
  - title: Semana, mes, año
    text: Tiempo total, rachas y un gráfico día a día de cada periodo.
  - title: Una meta anual de backlog
    text: Fija cuántos juegos quieres terminar este año y sigue tu ritmo.
  - title: El resumen de tu año
    text: Historias a pantalla completa de tu año, con una tarjeta para compartir.
  - title: Capturas con F10
    text: Heronite guarda cada captura en el juego al que estás jugando.
faq:
  - q: ¿Heronite registra el tiempo de juego de los juegos emulados?
    a: Sí. Heronite registra los juegos emulados como cualquier otro juego que inicies desde él.
  - q: ¿Heronite sirve como gestor de backlog?
    a: Sí. Marca los juegos como Pendiente, Jugando, Terminado o Abandonado, y fija una meta anual de juegos terminados.
  - q: ¿Mi historial de juego se envía a algún sitio?
    a: No. Heronite guarda las sesiones como archivos JSON planos en su carpeta de datos en tu PC. Mira [Archivos y carpetas](/docs/files-and-folders/).
  - q: ¿Heronite importa capturas de otras herramientas?
    a: Sí. Heronite lee una carpeta con una subcarpeta por juego, como las capturas de Xbox Game Bar, y las asocia a los juegos por nombre.
related:
  - /features/game-library/
  - /features/saves-and-backups/
  - /features/console-mode/
---

El tiempo de juego aparece bajo cada carátula, en los detalles del juego, en su línea de tiempo y en su página del modo consola.

Heronite guarda todo en tu PC como archivos JSON planos, sin telemetría. Para hacer una copia, mira [partidas guardadas y copias de seguridad](/es/features/saves-and-backups/).

## ¿Cómo ver las horas jugadas fuera de Steam?

Conecta Epic o GOG en **Tiendas**. Si instalaste el juego por tu cuenta, pulsa <kbd>Ctrl</kbd> <kbd>N</kbd> y [añade el ejecutable a tu Colección](/es/features/game-library/).

Abre el juego desde Heronite, juega y ciérralo normalmente. Comprueba la duración de la sesión en la cronología del juego. Para compararla con otros juegos, abre **Estadísticas** y elige el periodo completo.

Heronite guarda el registro en tu PC. [Añadir el juego a Steam](/es/guides/add-non-steam-games/) crea un acceso directo sin transferir esas horas a tu perfil de Steam. El historial anterior solo se puede importar si la tienda o el lanzador de origen lo proporciona.

También puedes activar el registro de partidas iniciadas fuera de Heronite para juegos de cualquier tienda. Mantén Heronite abierto mientras juegas. Si el launcher se cierra al abrirse el juego, ajusta cómo detecta Heronite el proceso de ese juego.

## ¿Dónde veo mis estadísticas de juego?

Abre **Estadísticas** con <kbd>Ctrl</kbd> <kbd>6</kbd>. Elige **Semana**, **Mes**, **Año** o **Todo el tiempo** arriba y usa las flechas para cambiar de periodo. La pestaña **Resumen** muestra:

- El tiempo total jugado, comparado con el periodo anterior
- Los días jugados, tu racha de juego y el número de sesiones
- Tu día más activo y tus juegos más jugados
- Un **gráfico día a día** donde cada color es un juego distinto

Las otras pestañas:

- **Travesías** muestra tus juegos a lo largo del tiempo y cuáles jugaste a la vez.
- **Backlog** sigue tu meta y los juegos que terminaste.
- **Descubrimientos** destaca cosas como volver a un juego antiguo después de meses.
- **Álbum** reúne las capturas que hiciste.

## ¿Cómo fijo una meta anual de backlog?

1. Abre **Estadísticas** (<kbd>Ctrl</kbd> <kbd>6</kbd>) y su pestaña **Backlog**.
2. Fija una meta para el año con los botones de menos y más.

Un anillo de progreso muestra cuántos juegos terminaste, si vas bien y qué ritmo necesitas. Heronite compara tus horas con las de **[How Long To Beat](https://howlongtobeat.com)**.

![La pestaña Backlog de Heronite de 2026: 9 juegos terminados, un anillo que muestra 9 de una meta de 12, una línea de tiempo de juegos terminados y abandonados a lo largo de los meses, y una barra con todos los estados de la Colección entera.](../../../assets/screenshots/stats-backlog.webp)

*La pestaña Backlog, con su anillo de meta y la línea de tiempo de juegos terminados.*

Debajo del anillo:

- Una línea de tiempo del año, con los juegos terminados sobre la línea y los abandonados debajo
- Las horas que dedicaste a los juegos que terminaste y a los que abandonaste
- Cuántos días tardas desde la primera sesión hasta terminar un juego (la mediana)
- Tu cola de Pendientes y cuánto tardarías a tu ritmo habitual

## ¿Cómo abro el resumen de mi año de juegos?

Abre el banner de la página de **Estadísticas**, o pulsa <kbd>Ctrl</kbd> <kbd>K</kbd> y escribe "Resumen del año". Heronite muestra tu año en **siete historias a pantalla completa**, al final del año o en cualquier momento antes.

![La primera historia del resumen del año, Tu 2026 en juegos, con el número de días, juegos y sesiones junto a un muro de carátulas de juegos.](../../../assets/screenshots/year-in-review.webp)

*La primera historia, sobre un muro de carátulas.*

Las historias cubren tu mes más activo, tu racha más larga, tu pausa más larga y el juego del año. Las últimas muestran cuándo sueles jugar y luego un cierre. **Copiar resumen** copia un texto corto de tu año para publicarlo donde quieras.

![La última historia del resumen del año, Eso es todo, con el número de capturas hechas, la lista de juegos terminados y una tarjeta para compartir con las horas totales y los tres juegos más jugados.](../../../assets/screenshots/year-in-review-wrap.webp)

*La última historia acaba con una tarjeta de tu año, lista para compartir.*

## ¿Cómo guardo el momento de un logro?

En **Ajustes → Logros**, guarda una captura por cada logro o solo por los raros. En Linux también puedes guardar una repetición de 30 segundos. Vuelve a ver esos momentos en el Diario y en tu resumen del año.

Para los logros locales, la página del juego muestra dónde ha buscado Heronite. Lee los archivos sin modificarlos y conserva tu progreso aunque desaparezca una partida guardada.

![Opciones de captura al desbloquear logros.](../../../assets/screenshots/achievement-moments.webp)

## ¿Cómo añado notas y capturas a mi historial de juego?

Cada juego tiene un **diario** para notas, como dónde lo dejaste. Aparece en la misma línea de tiempo que tus sesiones.

Para las capturas, pulsa <kbd>F10</kbd> mientras juegas. Heronite asocia la captura al juego, y puedes cambiar la tecla en **Ajustes → Capturas**. La pestaña **Álbum** y la página de cada juego muestran lo que capturaste.

Siguiente: [descarga Heronite](/es/download/).
