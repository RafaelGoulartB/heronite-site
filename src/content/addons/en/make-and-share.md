---
title: "Share a Heronite Extension, Theme or Metadata Source"
description: "How to share a Heronite add-on: pack it, keep it in your own repository, and open a pull request on heronite-addons so it shows in the app's Get more galleries."
eyebrow: Add-ons
headline: "Make and *share* an add-on"
lead: "Your add-on stays in your own repository. Heronite's list holds one small entry that points to it, pinned to a commit, and a review puts it in the app."
navLabel: Make and share
summary: "Put your extension, theme or source in Heronite's list: one entry, pinned by SHA-256, added by a pull request and a review."
order: 4
hero: ../../../assets/screenshots/console-theme-dusk-shelves.webp
heroAlt: "Console mode with the Dusk Shelves theme, a small, complete console theme package: Castlevania: Symphony of the Night's name, facts and overview over the game's own art, above shelves of covers."
og: /og/make-and-share.jpg
updated: 2026-12-22
highlights:
  - title: Your code stays yours
    text: The add-on lives in your repository, under your licence.
  - title: One small entry
    text: The list holds who owns it and where its files are.
  - title: Pinned by SHA-256
    text: What was reviewed is exactly what installs.
  - title: Checked twice
    text: By the same checks the app makes, then by a maintainer.
faq:
  - q: Do I need Heronite's list to share an add-on?
    a: No. A package file or, for a desktop theme, a public repository installs on any PC. The list puts your add-on in the app's **Get more** galleries for everyone.
  - q: Which sites can host my add-on?
    a: Your repository can be on GitHub, GitLab or Codeberg. Every address in your entry names a commit of it, or a file of one of its releases.
  - q: What happens to installed copies if I leave the list?
    a: They keep working. Open a pull request that deletes your entry, and the add-on stops showing in the galleries.
  - q: Can I add an extension that is not a theme or a metadata source?
    a: Yes. Submit a .heronite-ext package and list its permissions for review.
related:
  - /addons/extensions/
  - /addons/desktop-themes/
  - /addons/console-themes/
  - /addons/metadata-sources/
---

## How can I share an add-on?

- **As a file.** Send the package: a `.heronite-ext`, `.heronite-theme`, a `.heronite-console-theme`, or a source's `.zip`. Anyone can install it with **Install from a file…**.
- **From a repository.** Put a desktop theme's folder in a public repository. Anyone can install it with **☰ → Add-ons → Themes → From a repository…**.
- **In Heronite's list.** Add one entry to [heronite-addons](https://github.com/RafaelGoulartB/heronite-addons) and, after a review, your add-on shows in **Extensions**, **Get more themes** or **Get more sources** for everyone.

You can also publish a list of your own: an `index.json` in Heronite's format, served over https, that users add with **Lists…** in the gallery. The [extensions reference](https://github.com/RafaelGoulartB/Heronite/blob/main/docs/extension/metadata-reference.md) has its format.

## How does Heronite's list work?

The list holds no add-on's code. Each add-on lives in its author's repository. The list has one small JSON file per add-on that says who owns it, where its repository is, and where its files are, pinned to a commit with their SHA-256.

What was reviewed is exactly what installs. If a file changes after the review, its SHA-256 no longer matches and the app refuses it. So every update goes through a new pull request.

Heronite's own add-ons live in [heronite-addons-official](https://github.com/RafaelGoulartB/heronite-addons-official) and are listed the same way as anyone's.

## How do I add my add-on to the list?

### 1. Make and pack it in your repository

- **An extension**: follow the [extension reference](https://github.com/RafaelGoulartB/Heronite/blob/main/docs/extension/extensions.md) and pack the folder with `heronite-rs ext pack <folder> <out>` (`.heronite-ext`).
- **A desktop theme**: follow [Desktop themes](/addons/desktop-themes/#how-do-i-make-a-desktop-theme), then run `heronite-rs theme check <folder>` and `heronite-rs theme pack <folder>`. Commit the `<id>-<version>.heronite-theme` package, or attach it to a release.
- **A console theme**: export it and make its package as in [Console mode themes](/addons/console-themes/#how-do-i-make-a-console-theme). Commit the `<id>-<version>.heronite-console-theme` package and the folder beside it.
- **A metadata source**: write its `source.toml` and `source.js` as in [Metadata sources](/addons/metadata-sources/#how-do-i-write-a-metadata-source).

Push, and note the commit: its 40 hex digits.

### 2. Write your entry

Fork [heronite-addons](https://github.com/RafaelGoulartB/heronite-addons) and add one file named after your add-on's id:

| Kind | File |
|---|---|
| Extensions | `extensions/entries/<id>.json` |
| Desktop theme | `themes/desktop/entries/<id>.json` |
| Console theme | `themes/console/entries/<id>.json` |
| Metadata source | `metadata/entries/<id>.json` |

A desktop theme's entry:

```json
{
  "id": "neon-nights",
  "owner": "your-github-login",
  "repository": "https://github.com/your-github-login/neon-nights",
  "package": {
    "url": "https://raw.githubusercontent.com/your-github-login/neon-nights/<commit>/neon-nights-1.0.0.heronite-theme",
    "sha256": "<sha256 of the package>"
  },
  "preview": "https://raw.githubusercontent.com/your-github-login/neon-nights/<commit>/preview.webp",
  "previewLight": "https://raw.githubusercontent.com/your-github-login/neon-nights/<commit>/preview-light.webp"
}
```

A console theme's entry has the same shape without `previewLight`. A metadata source's entry lists `source.toml` and `source.js` under `files`, each with its address and SHA-256.

Every address names your commit, or a file of one of your releases. `sha256sum <file>` gives each SHA-256. The name, version and the rest are read from the files themselves, and `index.json` is rebuilt after the merge, so do not edit it.

### 3. Open a pull request

The `check` workflow then:

- downloads every file, checks its SHA-256 and checks it the way Heronite does: a theme's files, layouts, pictures and contrast, a console theme's JSON and pictures, a source's manifest;
- makes sure every address is pinned and inside the repository you named;
- for an update, checks that you are the entry's owner and that the version is higher;
- writes a summary with a link to what changed between the two commits.

### 4. The review

A maintainer then reviews what a machine cannot: your licence and your fonts' licences, the right to use the pictures, a name without others' trademarks, the quality and, for a metadata source, its script and the sites it reaches. Once merged, your add-on shows in Heronite's gallery.

## How do I update or remove my add-on?

An update is the same pull request again: a new commit, a new SHA-256 and a higher version. To leave the list, open a pull request that deletes your entry. Installed copies keep working.

## What are the rules?

- One entry per add-on, and its id never changes.
- Only the entry's owner, or a maintainer, changes an entry.
- Nothing outside the `entries` folders changes without a maintainer.
- Name the sites and permissions your extension needs.

The [contributing guide](https://github.com/RafaelGoulartB/heronite-addons/blob/main/CONTRIBUTING.md) in heronite-addons has the full steps.
