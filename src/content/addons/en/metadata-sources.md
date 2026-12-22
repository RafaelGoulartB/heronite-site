---
title: "Metadata Sources for Heronite: Wikipedia, VNDB, DLsite"
description: "Add sites to Heronite's metadata search: Wikipedia, VNDB for visual novels and DLsite for doujin games, or write your own source in a few lines of JavaScript."
eyebrow: Add-ons
headline: "Metadata *sources* for Heronite"
lead: "A metadata source adds a site or a database that Heronite asks about your games: descriptions, release dates, genres and pictures. It sits in Settings → Metadata next to the built-in sources."
navLabel: Metadata sources
summary: "More sites for descriptions, dates and art: Wikipedia, VNDB for visual novels, DLsite for doujin games, or your own."
order: 3
og: /og/metadata-sources.jpg
updated: 2026-12-22
highlights:
  - title: One click to add
    text: Get more sources lists every source in Heronite's list.
  - title: Your order, your settings
    text: Turn a source on or off, move it up or down, give it a key.
  - title: In a sandbox
    text: A source reaches only the sites it names, and never your files.
  - title: Two files to write
    text: A source.toml and a short source.js.
faq:
  - q: Does a metadata source see my whole library?
    a: "No. It gets only the game it is asked about: its name, year, platform, store, the ids it already has and the name of its file or folder, never a path."
  - q: Why does a source not find my game?
    a: Some sources are asked only when the others did not find the game, and some only for some games, like VNDB for visual novels. You can also search one source by name in the game's metadata search.
  - q: Can a source show adult pictures?
    a: A source can flag a picture as adult. Heronite hides it, and takes one from the next source, unless **Allow adult covers** is on.
related:
  - /features/game-library/
  - /docs/metadata-and-art/
  - /addons/make-and-share/
---

## How do I install a metadata source?

Open **Settings → Metadata** and choose **Get more sources**. Before you install one, Heronite shows which sites it connects to, what it reads from your games and any settings it asks for, such as an API key.

Once installed, a source sits in your list like a built-in one. You can turn it on or off, put it in the order you prefer and change its settings. When the list has a newer version, **Updates** shows it.

**Install from a file…** takes a source's `.zip`, or the `source.toml` in its folder. Heronite tells you that nobody checked a source installed this way.

## Which sources come from Heronite?

Four, in [heronite-addons-official](https://github.com/RafaelGoulartB/heronite-addons-official/tree/main/metadata). None is made by or affiliated with the site it reads.

### PlayStation Store

Find covers, backgrounds, logos and game details for PS4 and PS5. To import play time and trophies, use [PlayStation Library](/guides/playstation-library/).

### Wikipedia

The first paragraphs of the game's Wikipedia article as its description, in your language when Wikipedia has the article in it, else in English. It also fills the release date. It is asked only when the other sources lack the game.

### VNDB

The Visual Novel Database, for visual novels and Japanese titles, through its public API with no key. It finds a game by its Japanese, romaji or English name, or by a VNDB id like `v17`. It fills the description, release date, developers, themes, score, the cover and a screenshot as the background.

### DLsite

Doujin and indie games, found by the DLsite product code in their title or folder name, like `RJ01234567`. It was written by lurebat. DLsite has no API, so the source reads the data behind its product pages, which may change or stop working. Pictures of products not rated for all ages are flagged adult.

## What can a source fill?

A source has one of three kinds:

| Kind | Use |
|---|---|
| Details | Helps decide which game is which, and fills its fields |
| Pictures | Only pictures: covers, background art and logos |
| Extras | Fills fields beside the others, without deciding which game it is |

It can fill the description, release date, developers, publishers, genres, themes, game modes, platforms, series, features, critic score, age ratings, covers, the background art and the logo.

A source can be asked about every game, or only emulated games, games of some platforms or games from some stores. It can also wait until the other sources did not find the game.

## Is a metadata source safe?

A source runs a script, so Heronite keeps it in a sandbox:

- It can reach only the sites its `source.toml` names, over `https`.
- It cannot read your files, your library or other sources' settings.
- It gets only the game it is asked about, never a path on your PC.
- Each call has 10 seconds and 12 requests. A source that fails 5 times in a row stops until you turn it on again.

In Heronite's list, a maintainer also reads each source's script and the sites it reaches before it is added.

## How do I write a metadata source?

A source is a folder with two files. `source.toml` says what it is, what it fills and which sites it may reach:

```toml
id = "exampledb"
name = "Example DB"
version = "1.0.0"
api = 1
author = "Your name"
kind = "details"

[provides]
fields = ["description", "releaseDate", "genres", "cover"]

[network]
hosts = ["api.example.org"]
images = ["images.example.org"]
rate = "2/s"
```

`source.js` exports `find`, which returns the games it may be, and `fetch`, which returns one game's details:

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

Install it with **Settings → Metadata → Install from a file…**, then look a game up: your source answers with the others. After a change, use **Update from a file…** on its row.

The [metadata source guide](https://github.com/RafaelGoulartB/Heronite/blob/main/docs/extension/metadata.md) covers settings, which games a source is asked about, and every helper the script can call. To put your source in Heronite's list, read [Make and share an add-on](/addons/make-and-share/).
