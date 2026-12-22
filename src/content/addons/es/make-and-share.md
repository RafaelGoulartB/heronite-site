---
title: "Publica una extensión, tema o fuente en Heronite"
description: "Cómo compartir un complemento de Heronite: empaquétalo, guárdalo en tu repositorio y abre un pull request en heronite-addons para que salga en la app."
eyebrow: Complementos
headline: "Crea y *comparte* un complemento"
lead: "Tu complemento se queda en tu propio repositorio. La lista de Heronite guarda una pequeña entrada que apunta a él, fijada a un commit, y una revisión lo lleva a la app."
navLabel: Crear y compartir
summary: "Pon tu extensión, tema o fuente en la lista de Heronite: una entrada, fijada por SHA-256, añadida con un pull request y una revisión."
order: 4
hero: ../../../assets/screenshots/console-theme-dusk-shelves.webp
heroAlt: "El modo consola con el tema Dusk Shelves, un paquete de tema de consola pequeño y completo: el nombre, los datos y la descripción de Castlevania: Symphony of the Night sobre el arte del propio juego, encima de estantes de portadas."
og: /og/make-and-share.jpg
updated: 2026-12-22
highlights:
  - title: Tu código sigue siendo tuyo
    text: El complemento vive en tu repositorio, con tu licencia.
  - title: Una pequeña entrada
    text: La lista guarda quién es el dueño y dónde están sus archivos.
  - title: Fijado por SHA-256
    text: Lo que se revisó es exactamente lo que se instala.
  - title: Revisado dos veces
    text: Con las mismas comprobaciones que hace la app, y luego por un mantenedor.
faq:
  - q: ¿Necesito la lista de Heronite para compartir un complemento?
    a: No. Un archivo de paquete o, para un tema de escritorio, un repositorio público se instala en cualquier PC. La lista pone tu complemento en las galerías **Obtener más** de la app para todo el mundo.
  - q: ¿En qué sitios puede estar mi complemento?
    a: Tu repositorio puede estar en GitHub, GitLab o Codeberg. Cada dirección de tu entrada apunta a un commit suyo, o a un archivo de una de sus versiones publicadas.
  - q: ¿Qué pasa con las copias instaladas si salgo de la lista?
    a: Siguen funcionando. Abre un pull request que borre tu entrada, y el complemento deja de salir en las galerías.
  - q: ¿Puedo añadir una extensión que no sea un tema ni una fuente de metadatos?
    a: Sí. Envía un paquete .heronite-ext con sus permisos para revisión.
related:
  - /addons/extensions/
  - /addons/desktop-themes/
  - /addons/console-themes/
  - /addons/metadata-sources/
---

## ¿Cómo puedo compartir un complemento?

- **Como archivo.** Envía el paquete: un `.heronite-ext`, `.heronite-theme`, un `.heronite-console-theme` o el `.zip` de una fuente. Cualquiera lo instala con **Instalar desde un archivo…**.
- **Desde un repositorio.** Pon la carpeta de un tema de escritorio en un repositorio público. Cualquiera lo instala con **☰ → Complementos → Temas → Desde un repositorio…**.
- **En la lista de Heronite.** Añade una entrada a [heronite-addons](https://github.com/RafaelGoulartB/heronite-addons) y, tras la revisión, tu complemento sale en **Extensiones**, **Obtener más temas** u **Obtener más fuentes** para todo el mundo.

También puedes publicar tu propia lista: un `index.json` con el formato de Heronite, servido por https, que se añade con **Listas…** en la galería. La [referencia de extensiones](https://github.com/RafaelGoulartB/Heronite/blob/main/docs/extension/metadata-reference.md) (en inglés) tiene su formato.

## ¿Cómo funciona la lista de Heronite?

La lista no guarda el código de ningún complemento. Cada complemento vive en el repositorio de su autor. La lista tiene un pequeño archivo JSON por complemento que dice quién es el dueño, dónde está su repositorio y dónde están sus archivos, fijados a un commit con su SHA-256.

Lo que se revisó es exactamente lo que se instala. Si un archivo cambia después de la revisión, su SHA-256 ya no coincide y la app lo rechaza. Por eso cada actualización pasa por un nuevo pull request.

Los complementos del propio Heronite están en [heronite-addons-official](https://github.com/RafaelGoulartB/heronite-addons-official) y se listan igual que los de cualquiera.

## ¿Cómo añado mi complemento a la lista?

### 1. Créalo y empaquétalo en tu repositorio

- **Una extensión**: consulta la [referencia de extensiones](https://github.com/RafaelGoulartB/Heronite/blob/main/docs/extension/extensions.md) y empaqueta la carpeta con `heronite-rs ext pack <folder> <out>` (`.heronite-ext`).
- **Un tema de escritorio**: sigue [Temas de escritorio](/es/addons/desktop-themes/#cómo-creo-un-tema-de-escritorio) y ejecuta `heronite-rs theme check <carpeta>` y `heronite-rs theme pack <carpeta>`. Haz commit del paquete `<id>-<versión>.heronite-theme`, o adjúntalo a una versión publicada.
- **Un tema de consola**: expórtalo y prepara su paquete como en [Temas del modo consola](/es/addons/console-themes/#cómo-creo-un-tema-de-consola). Haz commit del paquete `<id>-<versión>.heronite-console-theme` y de la carpeta a su lado.
- **Una fuente de metadatos**: escribe su `source.toml` y su `source.js` como en [Fuentes de metadatos](/es/addons/metadata-sources/#cómo-escribo-una-fuente-de-metadatos).

Haz push y apunta el commit: sus 40 dígitos hexadecimales.

### 2. Escribe tu entrada

Haz un fork de [heronite-addons](https://github.com/RafaelGoulartB/heronite-addons) y añade un archivo con el id de tu complemento:

| Tipo | Archivo |
|---|---|
| Extensiones | `extensions/entries/<id>.json` |
| Tema de escritorio | `themes/desktop/entries/<id>.json` |
| Tema de consola | `themes/console/entries/<id>.json` |
| Fuente de metadatos | `metadata/entries/<id>.json` |

La entrada de un tema de escritorio:

```json
{
  "id": "neon-nights",
  "owner": "tu-usuario-de-github",
  "repository": "https://github.com/tu-usuario-de-github/neon-nights",
  "package": {
    "url": "https://raw.githubusercontent.com/tu-usuario-de-github/neon-nights/<commit>/neon-nights-1.0.0.heronite-theme",
    "sha256": "<sha256 del paquete>"
  },
  "preview": "https://raw.githubusercontent.com/tu-usuario-de-github/neon-nights/<commit>/preview.webp",
  "previewLight": "https://raw.githubusercontent.com/tu-usuario-de-github/neon-nights/<commit>/preview-light.webp"
}
```

La entrada de un tema de consola tiene la misma forma, sin `previewLight`. La de una fuente de metadatos lista `source.toml` y `source.js` en `files`, cada uno con su dirección y su SHA-256.

Cada dirección apunta a tu commit, o a un archivo de una de tus versiones publicadas. `sha256sum <archivo>` te da cada SHA-256. El nombre, la versión y lo demás se leen de los propios archivos, y `index.json` se rehace después del merge, así que no lo edites.

### 3. Abre un pull request

El workflow `check` entonces:

- descarga cada archivo, comprueba su SHA-256 y lo revisa como lo hace Heronite: los archivos, diseños, imágenes y contraste de un tema, el JSON y las imágenes de un tema de consola, el manifiesto de una fuente;
- se asegura de que cada dirección esté fijada a un commit y dentro del repositorio que indicaste;
- en una actualización, comprueba que eres el dueño de la entrada y que la versión es mayor;
- escribe un resumen con un enlace a lo que cambió entre los dos commits.

### 4. La revisión

Después, un mantenedor revisa lo que una máquina no puede: tu licencia y la de tus fuentes tipográficas, el derecho a usar las imágenes, un nombre sin marcas de otros, la calidad y, en una fuente de metadatos, su script y los sitios a los que llega. Tras el merge, tu complemento sale en la galería de Heronite.

## ¿Cómo actualizo o quito mi complemento?

Una actualización es el mismo pull request otra vez: un commit nuevo, un SHA-256 nuevo y una versión mayor. Para salir de la lista, abre un pull request que borre tu entrada. Las copias instaladas siguen funcionando.

## ¿Cuáles son las reglas?

- Una entrada por complemento, y su id nunca cambia.
- Solo el dueño de la entrada, o un mantenedor, cambia una entrada.
- Nada fuera de las carpetas `entries` cambia sin un mantenedor.
- Indica los sitios y permisos que necesita tu extensión.

La [guía de contribución](https://github.com/RafaelGoulartB/heronite-addons/blob/main/CONTRIBUTING.md) de heronite-addons (en inglés) tiene todos los pasos.
