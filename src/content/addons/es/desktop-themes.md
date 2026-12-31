---
title: "Temas de escritorio para Heronite: instala o crea el tuyo"
description: "Explora seis temas de escritorio gratuitos para Heronite, como Circuit, Folio y Vista. Elige una paleta, instala un tema o crea el tuyo para Linux y Windows."
eyebrow: Complementos
headline: "*Temas* de escritorio para Heronite"
lead: "Un tema de escritorio cambia los colores, las fuentes y los iconos de Heronite, y puede organizar a su manera la ventana, la página del juego y las portadas. Es texto e imágenes: nada en él se ejecuta."
navLabel: Temas de escritorio
summary: "Colores, fuentes, iconos y diseños para la app de escritorio. Instala uno desde la lista de Heronite, un archivo o un repositorio."
order: 1
hero: ../../../assets/screenshots/theme-circuit.webp
heroAlt: "Circuit · Una cuadrícula compacta de portadas con iconos pixelados y controles en la barra inferior."
og: /og/desktop-themes.jpg
updated: 2026-12-31
highlights:
  - title: Tres formas de instalar
    text: Desde la lista de Heronite, desde un archivo o desde un repositorio público.
  - title: Más que colores
    text: Fuentes, iconos, un fondo y diseños para la ventana, la página del juego y las portadas.
  - title: Variantes y opciones
    text: Elige las paletas y los interruptores de un tema en Personalizar.
  - title: Nada se ejecuta
    text: Un tema es texto e imágenes, revisados antes de instalarse.
faq:
  - q: ¿Un tema de escritorio cambia el modo consola?
    a: No. El modo consola tiene sus propios temas, que se crean en Ajustes. Mira [Temas del modo consola](/addons/console-themes/).
  - q: ¿Cómo vuelvo al aspecto propio de Heronite?
    a: Abre ☰ → Complementos → Temas y elige **Usar tema predeterminado**. Quitar el tema en uso también devuelve el aspecto de Heronite.
  - q: ¿Y si un tema hace que Heronite se cierre?
    a: Heronite desactiva ese tema la próxima vez que se inicia, así que nunca te quedas bloqueado. El modo seguro arranca con los temas de escritorio desactivados.
  - q: ¿Un tema funciona en Linux y Windows?
    a: Sí. Un tema es la misma carpeta de archivos en los dos sistemas.
related:
  - /addons/console-themes/
  - /addons/make-and-share/
  - /features/game-library/
---

## ¿Cómo instalo un tema de escritorio?

Abre **☰ → Complementos → Temas**. Hay tres caminos:

- **Obtener más temas** muestra los temas de la lista de Heronite, con una vista previa de cada uno. Pasaron una revisión, y Heronite compara cada paquete con la lista antes de instalarlo.
- **Instalar desde un archivo…** acepta un archivo `.heronite-theme` que alguien te pasó.
- **Desde un repositorio…** acepta la dirección de un repositorio público en GitHub, GitLab, Codeberg o Bitbucket. Si el repositorio tiene varios temas, pega la dirección de la carpeta del tema, como `…/tree/main/mi-tema`.

Antes de instalar nada, Heronite muestra el tema, de dónde viene y qué cambia. Elige **Instalar y aplicar** para usarlo enseguida, o **Solo instalar**.

## ¿Qué temas vienen de Heronite?

Los seis [temas oficiales](https://github.com/RafaelGoulartB/heronite-addons-official/tree/main/themes/desktop) son gratuitos bajo la licencia MIT. Cada uno se adapta a la ventana y ofrece tres paletas. Las imágenes de los juegos pertenecen a sus editoras.

### Circuit

Una cuadrícula compacta de portadas con iconos pixelados y controles en la barra inferior.

### Folio

Portadas enmarcadas sobre papel o madera de nogal, con la lista de juegos al lado.

![Folio · Black Myth: Wukong](../../../assets/screenshots/theme-folio.webp)

### Vista

La ilustración ocupa toda la ventana con una franja de portadas a la derecha.

![Vista · No Man’s Sky](../../../assets/screenshots/theme-vista.webp)

### Bento Grid

Una cuadrícula flexible reúne la portada, la ilustración y el historial de partidas en bloques separados.

![Bento Grid · Hades II](../../../assets/screenshots/theme-bento-grid.webp)

### Classic Client

Una imagen panorámica sobre la barra de juego, con la biblioteca a la izquierda.

![Classic Client · Lies of P](../../../assets/screenshots/theme-classic-client.webp)

### Frosted Glass

Paneles translúcidos que toman los colores de la ilustración del juego.

![Frosted Glass · Dave the Diver](../../../assets/screenshots/theme-frosted-glass.webp)

## ¿Qué puede cambiar un tema?

- **Colores**, para el esquema oscuro, el claro o los dos. Si un tema solo tiene uno, se muestra en ese.
- **Variantes** (otras paletas) y **opciones** (interruptores y selecciones), que eliges en **Personalizar**.
- **Fuentes**, **iconos** y una **imagen de fondo**.
- **Diseños** para la ventana, la página del juego (Vista de enfoque), las portadas y el panel del juego que se abre en la cuadrícula. Un tema sin diseños mantiene el diseño propio de Heronite con sus colores.
- **Un aspecto recomendado** para las portadas: esquinas, densidad y lo que se muestra en ellas. **Aplicar el aspecto recomendado del tema** lo aplica; hasta entonces se quedan tus elecciones.

## ¿Un tema de escritorio es seguro?

Sí. Un tema es una carpeta de archivos de texto e imágenes, y Heronite solo la lee. No puede ejecutar código, conectarse a la red ni leer tus archivos.

Heronite revisa cada paquete antes de instalarlo: sus archivos y tamaños, que sus diseños usen solo elementos conocidos y que sus imágenes, fuentes e iconos no lleven nada más. Si un color hiciera difícil leer el texto, Heronite lo ajusta.

Un tema de la lista de Heronite queda fijado a sus archivos por SHA-256: un archivo que cambió después de la revisión se rechaza. Un tema desde un archivo o un repositorio también se instala, y Heronite te avisa de que nadie lo revisó.

## ¿Cómo creo un tema de escritorio?

Necesitas un editor de texto y Heronite. Dos comandos empiezan un tema y abren Heronite dibujándolo:

```sh
heronite-rs theme new mi-tema --name "Mi Tema" --author "Tu nombre"
heronite-rs --theme-dev mi-tema
```

Cada vez que guardas un archivo en `mi-tema/`, la ventana se actualiza. También puedes vincular la carpeta desde **☰ → Complementos → Temas → Vincular carpeta…**. En Flatpak, escribe `flatpak run app.heronite.Heronite` en lugar de `heronite-rs`.

Los colores van en `theme.toml`:

```toml
[palette.dark]
page = "#1b2838"     # el fondo de la ventana
panel = "#171d25"    # los paneles laterales y la cabecera
text = "#dcdedf"
accent = "#66c0f4"   # enlaces, selección, resaltados
```

Cuando quede bien, revísalo y empaquétalo en un solo archivo:

```sh
heronite-rs theme check mi-tema   # lista lo que esté mal
heronite-rs theme pack mi-tema    # genera mi-tema-0.1.0.heronite-theme
```

La [guía de temas](https://github.com/RafaelGoulartB/Heronite/blob/main/docs/extension/themes.md) (en inglés) explica cada clave, los archivos de diseño y los límites. Para poner tu tema en la lista de Heronite, lee [Crear y compartir un complemento](/es/addons/make-and-share/).
