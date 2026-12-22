---
title: "Fuentes de metadatos para Heronite: Wikipedia, VNDB, DLsite"
description: "Añade sitios a la búsqueda de metadatos de Heronite: Wikipedia, VNDB para novelas visuales y DLsite para juegos doujin, o escribe la tuya en JavaScript."
eyebrow: Complementos
headline: "*Fuentes* de metadatos para Heronite"
lead: "Una fuente de metadatos añade un sitio o una base de datos a la que Heronite pregunta por tus juegos: descripciones, fechas de lanzamiento, géneros e imágenes. Aparece en Ajustes → Metadatos junto a las fuentes incluidas."
navLabel: Fuentes de metadatos
summary: "Más sitios para descripciones, fechas y arte: Wikipedia, VNDB para novelas visuales, DLsite para juegos doujin, o la tuya."
order: 3
og: /og/metadata-sources.jpg
updated: 2026-12-22
highlights:
  - title: Un clic para añadirla
    text: Obtener más fuentes lista cada fuente de la lista de Heronite.
  - title: Tu orden, tus ajustes
    text: Activa o desactiva una fuente, súbela o bájala, dale una clave.
  - title: En un sandbox
    text: Una fuente solo llega a los sitios que declara, y nunca a tus archivos.
  - title: Dos archivos que escribir
    text: Un source.toml y un source.js corto.
faq:
  - q: ¿Una fuente de metadatos ve toda mi biblioteca?
    a: "No. Solo recibe el juego por el que se le pregunta: su nombre, año, plataforma, tienda, los ids que ya tiene y el nombre de su archivo o carpeta, nunca una ruta."
  - q: ¿Por qué una fuente no encuentra mi juego?
    a: Algunas fuentes solo se consultan cuando las demás no encontraron el juego, y otras solo para ciertos juegos, como VNDB para novelas visuales. También puedes buscar en una fuente por nombre desde la búsqueda de metadatos del juego.
  - q: ¿Una fuente puede mostrar imágenes para adultos?
    a: Una fuente puede marcar una imagen como para adultos. Heronite la oculta y toma una de la siguiente fuente, salvo que **Permitir portadas para adultos** esté activado.
related:
  - /features/game-library/
  - /docs/metadata-and-art/
  - /addons/make-and-share/
---

## ¿Cómo instalo una fuente de metadatos?

Abre **Ajustes → Metadatos** y elige **Obtener más fuentes**. Antes de instalar una, Heronite muestra a qué sitios se conecta, qué lee de tus juegos y los ajustes que pide, como una clave de API.

Una vez instalada, la fuente está en tu lista como una incluida. Puedes activarla o desactivarla, ponerla en el orden que prefieras y cambiar sus ajustes. Cuando la lista tiene una versión más nueva, **Actualizaciones** la muestra.

**Instalar desde un archivo…** acepta el `.zip` de una fuente, o el `source.toml` de su carpeta. Heronite te avisa de que nadie revisó una fuente instalada así.

## ¿Qué fuentes vienen de Heronite?

Cuatro, en [heronite-addons-official](https://github.com/RafaelGoulartB/heronite-addons-official/tree/main/metadata). Ninguna está hecha por el sitio que lee ni afiliada a él.

### PlayStation Store

Busca carátulas, fondos, logos y detalles de juegos de PS4 y PS5. Para importar las horas de juego y los trofeos, usa [PlayStation Library](/es/guides/playstation-library/).

### Wikipedia

Los primeros párrafos del artículo del juego en Wikipedia como descripción, en tu idioma cuando Wikipedia tiene el artículo en él, y si no en inglés. También rellena la fecha de lanzamiento. Solo se consulta cuando las demás fuentes no tienen el juego.

### VNDB

The Visual Novel Database, para novelas visuales y títulos japoneses, a través de su API pública y sin clave. Encuentra un juego por su nombre en japonés, romaji o inglés, o por un id de VNDB como `v17`. Rellena la descripción, la fecha de lanzamiento, los desarrolladores, los temas, la puntuación, la portada y una captura como fondo.

### DLsite

Juegos doujin e indie, encontrados por el código de producto de DLsite que aparece en su título o en el nombre de su carpeta, como `RJ01234567`. La escribió lurebat. DLsite no tiene API, así que la fuente lee los datos detrás de sus páginas de producto, que pueden cambiar o dejar de funcionar. Las imágenes de productos que no son para todas las edades se marcan como para adultos.

## ¿Qué puede rellenar una fuente?

Una fuente es de uno de estos tres tipos:

| Tipo | Uso |
|---|---|
| Detalles | Ayuda a decidir qué juego es cuál y rellena sus campos |
| Imágenes | Solo imágenes: portadas, arte de fondo y logos |
| Extras | Rellena campos junto a las demás, sin decidir qué juego es |

Puede rellenar la descripción, la fecha de lanzamiento, desarrolladores, editoras, géneros, temas, modos de juego, plataformas, serie, características, puntuación de la crítica, clasificación por edad, portadas, el arte de fondo y el logo.

Una fuente puede consultarse para todos los juegos, o solo para juegos emulados, juegos de ciertas plataformas o juegos de ciertas tiendas. También puede esperar a que las demás fuentes no encuentren el juego.

## ¿Una fuente de metadatos es segura?

Una fuente ejecuta un script, así que Heronite la mantiene en un sandbox:

- Solo llega a los sitios que nombra su `source.toml`, por `https`.
- No puede leer tus archivos, tu biblioteca ni los ajustes de otras fuentes.
- Solo recibe el juego por el que se le pregunta, nunca una ruta de tu PC.
- Cada llamada tiene 10 segundos y 12 peticiones. Una fuente que falla 5 veces seguidas se detiene hasta que la vuelvas a activar.

En la lista de Heronite, un mantenedor también lee el script de cada fuente y los sitios a los que llega antes de añadirla.

## ¿Cómo escribo una fuente de metadatos?

Una fuente es una carpeta con dos archivos. `source.toml` dice qué es, qué rellena y a qué sitios puede llegar:

```toml
id = "exampledb"
name = "Example DB"
version = "1.0.0"
api = 1
author = "Tu nombre"
kind = "details"

[provides]
fields = ["description", "releaseDate", "genres", "cover"]

[network]
hosts = ["api.example.org"]
images = ["images.example.org"]
rate = "2/s"
```

`source.js` exporta `find`, que devuelve los juegos que pueden ser el buscado, y `fetch`, que devuelve los detalles de un juego:

```js
export async function find(game, ctx) {
  const r = await ctx.http.get("https://api.example.org/search", { query: { q: game.title } });
  if (r.status !== 200) return [];
  return r.json().results.map((g) => ({ id: String(g.id), title: g.name, year: g.year }));
}

export async function fetch(id, ctx) {
  const r = await ctx.http.get(`https://api.example.org/games/${id}`);
  if (r.status !== 200) return null;
  const g = r.json();
  return { title: g.name, description: g.summary, genres: g.genres, images: [{ kind: "cover", url: g.cover_url }] };
}
```

Instálala con **Ajustes → Metadatos → Instalar desde un archivo…** y busca un juego: tu fuente responde junto a las demás. Después de un cambio, usa **Actualizar desde un archivo…** en su fila.

La [guía de fuentes de metadatos](https://github.com/RafaelGoulartB/Heronite/blob/main/docs/extension/metadata.md) (en inglés) explica los ajustes, para qué juegos se consulta una fuente y cada función que el script puede llamar. Para poner tu fuente en la lista de Heronite, lee [Crear y compartir un complemento](/es/addons/make-and-share/).
