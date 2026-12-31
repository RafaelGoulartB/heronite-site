---
title: "Temas del modo consola de Heronite: instala y comparte"
description: "Dale un aspecto nuevo al modo consola de Heronite: instala Green Arc o Dusk Shelves, o crea tu tema en Ajustes, sin código, y compártelo en un solo archivo."
eyebrow: Complementos
headline: "Temas para el *modo consola*"
lead: "Un tema de consola define las pestañas y los diseños del modo consola, sus portadas, el fondo, los colores, las indicaciones de botones y el menú. Lo creas en Ajustes, sin código, y lo compartes en un solo archivo."
navLabel: Temas de consola
summary: "Aspectos nuevos para el modo de la TV y la Steam Deck, hechos en Ajustes sin código. Instala Green Arc, Dusk Shelves o el de cualquiera."
order: 2
hero: ../../../assets/screenshots/console-theme-green-arc.webp
heroAlt: "El modo consola con el tema Green Arc: portadas en cajas verdes sobre un arco con God of War III grande en el centro sobre su reflejo, una placa plateada con su nombre y “12 of 25”, e indicaciones de A, X e Y en color en un panel de la esquina."
og: /og/console-themes.jpg
updated: 2026-12-31
highlights:
  - title: Hecho en Ajustes
    text: Cambia cualquier opción, mírala al momento y guárdala como tema.
  - title: Un archivo para compartir
    text: Un paquete .heronite-console-theme se instala en cualquier PC.
  - title: Cambia desde el sofá
    text: El panel Personalizar de la TV lista los temas que instalaste.
  - title: Nada se ejecuta
    text: Un tema de consola son ajustes e imágenes, revisados antes de instalarse.
faq:
  - q: ¿Qué diferencia hay entre un tema de consola y un tema de escritorio?
    a: Un tema de consola solo cambia el modo consola, el modo pensado para mandos en la TV. Un [tema de escritorio](/addons/desktop-themes/) cambia la app de escritorio. Se instalan en sitios distintos y uno no afecta al otro.
  - q: ¿Tengo que escribir JSON para crear un tema de consola?
    a: No. **Todas las opciones** en Ajustes → Modo consola lo ajusta todo, y **Exportar…** escribe el JSON por ti. Solo añades una imagen de vista previa y unos datos para convertirlo en un paquete.
  - q: ¿Un tema de consola puede tener su propia imagen de fondo?
    a: Sí. Pon un WebP, PNG o JPEG en la carpeta `images/` del paquete e indícalo en el tema.
related:
  - /features/console-mode/
  - /addons/desktop-themes/
  - /addons/make-and-share/
---

## ¿Cómo instalo un tema de consola?

- **Desde la lista de Heronite**: abre **Ajustes → Modo consola** y elige **Obtener más temas**. Cada tema de ahí pasó una revisión.
- **Desde un archivo**: suelta un archivo `.heronite-console-theme` en **Ajustes → Modo consola** o en la biblioteca, o elige **Instalar desde un archivo…** en **Obtener más temas**.

Antes de instalar nada, Heronite muestra el tema, de dónde viene y qué cambia. En la TV, el panel **Personalizar** lista los temas que instalaste, para que cambies desde el sofá.

## ¿Qué temas de consola vienen de Heronite?

Dos, gratis con licencia MIT, en [heronite-addons-official](https://github.com/RafaelGoulartB/heronite-addons-official/tree/main/themes/console).

### Green Arc

Inspirado en la biblioteca de juegos de Xbox 360: portadas en cajas verdes sobre un arco amplio, la del centro grande sobre su reflejo, una placa plateada con su nombre y su posición, las indicaciones de A, B, X e Y en sus colores en un panel de la esquina, y un mando tenue detrás de los juegos, sobre gris carbón.

*Green Arc es la imagen de arriba de esta página. Xbox es una marca de Microsoft Corporation; este tema no está hecho ni respaldado por Microsoft.*

### Dusk Shelves

Estantes de portadas sobre el arte de cada juego, en el ámbar y ciruela del atardecer, con una cuadrícula de portadas para toda la biblioteca. También es un paquete pequeño y completo, así que empieza por él cuando crees el tuyo.

![El modo consola con el tema Dusk Shelves: el nombre, el año, la puntuación y la descripción de Castlevania: Symphony of the Night sobre el arte del propio juego, encima de un estante Seguir jugando y un estante de favoritos.](../../../assets/screenshots/console-theme-dusk-shelves.webp)

*Dusk Shelves. El arte de los juegos pertenece a sus editoras.*

## ¿Qué puede cambiar un tema de consola?

| Parte | Qué define |
|---|---|
| Pestañas | De 1 a 6 pestañas, cada una con su diseño y sus juegos (todos, instalados, favoritos, un estado, una tienda…) |
| Estantes | Las filas de portadas de los diseños Shelves, Cinema, Spotlight y Series X |
| Portadas | Forma, tamaño, títulos, insignias, esquinas y enfoque |
| Fondo | El arte del juego, su portada, capturas, un color o una imagen propia, con oscurecido y desenfoque |
| Interfaz | Color de acento, colores, fuente, tamaño, reloj y la barra de pestañas |
| Controles | Las indicaciones de botones, su estilo y los sonidos de navegación |
| Páginas | La página del juego, el menú ☰ y la pantalla mientras arranca un juego |

Los diseños son Shelves, Spotlight, Cinema, Dashboard, Grid, Wheel, Carousel, Series X y Mundos.

Algunas opciones existen para temas que imitan el aspecto de una consola: el carrusel como un arco de portadas con una placa plateada para el nombre, las indicaciones en un panel de la esquina, A, B, X e Y en sus colores clásicos, el nombre de la pestaña como título de la página, y un mando grande y tenue detrás de los juegos. Green Arc usa las cinco.

## ¿Cómo creo un tema de consola?

No hace falta escribir el JSON a mano.

1. Abre **Ajustes → Modo consola**, elige el tema más parecido a lo que quieres y pulsa **Todas las opciones**. Cada cambio se ve al momento, en la imagen junto a las opciones y en la TV.
2. Pulsa **Tema nuevo** para guardarlo con un nombre, y luego **Exportar…** en su tarjeta. Eso escribe el tema entero en JSON.
3. Prepara una carpeta para el paquete:

```text
mi-tema-de-consola/
  console-theme.json   la exportación, con id, nombre, versión y licencia
  preview.webp         una imagen del tema, 960 × 540
  images/              opcional: su propia imagen de fondo
  README.md            opcional
  LICENSE              opcional
```

4. Revísalo y empaquétalo en un solo archivo:

```sh
heronite-rs theme check mi-tema-de-consola   # lista lo que esté mal
heronite-rs theme pack mi-tema-de-consola    # genera mi-tema-de-consola-1.0.0.heronite-console-theme
```

El `id` tiene de 2 a 40 letras minúsculas, números y guiones, y nunca cambia: las actualizaciones encuentran el tema por él. No puede ser el id de un tema incluido, como `classic` o `living-room`. Sube la `version` (`1.0.0`, `1.0.1`, `1.1.0`) en cada publicación.

Para tener un fondo propio, pon la imagen en `images/` e indícala en el tema:

```json
"background": { "source": "image", "image": "images/sky.webp" }
```

La [guía de temas de consola](https://github.com/RafaelGoulartB/Heronite/blob/main/docs/extension/console-themes.md) (en inglés) lista cada opción y límite. Para poner tu tema en la lista de Heronite, lee [Crear y compartir un complemento](/es/addons/make-and-share/).

## ¿Un tema de consola es seguro?

Sí. Un tema de consola son ajustes e imágenes, y Heronite solo los lee. No puede ejecutar código, conectarse a la red ni leer tus archivos. Antes de instalarlo, Heronite revisa sus archivos y tamaños, que sus imágenes sean imágenes y que su id no sea el de un tema incluido.
