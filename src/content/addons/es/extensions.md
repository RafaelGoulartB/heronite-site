---
title: "Extensiones del lanzador Heronite para Linux y Windows"
description: "Instala extensiones de Heronite en Linux y Windows. Importa logros de Playnite, exporta juegos en CSV, consulta noticias de Steam y compara requisitos de PC."
eyebrow: "Complementos"
headline: "Extensiones para tu *biblioteca de juegos*"
lead: "Añade noticias de Steam a la ficha del juego, importa logros de Playnite o exporta tu biblioteca a una hoja de cálculo."
navLabel: "Extensiones"
summary: "Añade noticias de Steam a la ficha del juego, importa logros de Playnite o exporta tu biblioteca a una hoja de cálculo."
order: 0
hero: "../../../assets/screenshots/extensions.webp"
heroAlt: "Catálogo de extensiones de Heronite con los permisos de Boot Video y las entradas Custom Importer, Import PA Achievements y Library Exporter."
og: "/og/extensions.jpg"
updated: 2026-12-31
related: ["/addons/make-and-share/", "/guides/playstation-library/", "/compare/playnite/"]
---

## Cómo instalar una extensión

1. En el escritorio, abre **☰ → Complementos → Extensiones → Examinar**.
2. Elige una extensión y comprueba quién la creó y a qué sitios y archivos necesita acceder.
3. Elige **Instalar** y revisa los permisos. Para gestionarla, vuelve a la pestaña de extensiones instaladas.

Las extensiones se ejecutan por separado. Todas pasan una revisión antes de entrar en el [catálogo](https://github.com/RafaelGoulartB/heronite-addons/tree/main/extensions). Comprueba los permisos de todos modos.

## Extensiones de la comunidad

- [Custom Importer](https://github.com/TIGamingTV/HeroniteCustomImporter), de TIGamingTV, mueve el juego descargado a la ubicación elegida y añade sus imágenes. Selecciona la carpeta y el ejecutable y comprueba el destino, ya que los archivos sobrantes van a la papelera.
- [Import PA Achievements](https://github.com/Gameil7/heronite-addons-repo/tree/main/import-pa-achievements), de Gameil, lee el archivo `AchievementSummary.csv` exportado por PlayniteAchievements. Primero [importa los juegos de Playnite](/es/compare/playnite/) para asociar los logros a cada juego.

## ¿Qué extensiones mantiene Heronite?

- **Library Exporter** exporta juegos, tiendas, valoraciones y horas en CSV, JSON o HTML. Abre el CSV en una hoja de cálculo para ordenar los pendientes.
- **PC Check** compara tu equipo con los requisitos del juego en Steam. **Players Now** muestra cuántas personas lo juegan ahora en Steam.
- **Steam News** añade noticias y notas de actualización a la ficha del juego. Mueve el bloque en **Ajustes → Apariencia → Secciones del juego**.
- **Boot Video** reproduce un vídeo al abrir la aplicación o el modo consola. **Viewer Mode** oculta las acciones de jugar, instalar y desinstalar. Usa `Ctrl+Alt+V` para alternar.
- [PlayStation Library](/es/guides/playstation-library/) muestra los juegos de PS4 y PS5 que has jugado, con horas y trofeos.

Las extensiones también pueden mostrar información en **Datos rápidos** y **Detalles** en la página del juego. Los campos dependen de la extensión instalada.

### Reseñas y bibliotecas de juegos

- **[Reviews & Scores](https://github.com/RafaelGoulartB/heronite-addons-official/tree/main/extensions/reviews-and-scores)** compara las opiniones de la crítica y los jugadores. Puntúa los juegos sobre diez y filtra por nota.
- **[Mobile Game Library](https://github.com/RafaelGoulartB/heronite-addons-official/tree/main/extensions/google-play-library)** añade tus juegos de Android de Google Play a la Colección.
- **[Hybrid Console Library](https://github.com/RafaelGoulartB/heronite-addons-official/tree/main/extensions/nintendo-library)** añade juegos de Nintendo Switch y Switch 2.

Las dos extensiones de biblioteca usan un perfil público de Exophase para importar portadas y tiempo de juego. Añaden entradas a la Colección sin descargar los juegos.

## ¿Puedo crear una extensión?

Puedes añadir filtros, criterios de ordenación, atajos y páginas. Consulta la [referencia de extensiones](https://github.com/RafaelGoulartB/Heronite/blob/main/docs/extension/extensions.md) y descubre [cómo enviar tu paquete a revisión](/es/addons/make-and-share/).
