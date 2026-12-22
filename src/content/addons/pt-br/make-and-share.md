---
title: "Publique uma extensão, tema ou fonte no Heronite"
description: "Como compartilhar um add-on do Heronite: empacote, deixe no seu repositório e abra um pull request no heronite-addons para ele aparecer nas galerias do app."
eyebrow: Add-ons
headline: "Crie e *compartilhe* um add-on"
lead: "O seu add-on fica no seu próprio repositório. A lista do Heronite guarda uma pequena entrada que aponta para ele, presa a um commit, e uma revisão coloca ele no app."
navLabel: Criar e compartilhar
summary: "Coloque o seu tema, extensão ou fonte na lista do Heronite: uma entrada, presa por SHA-256, adicionada por pull request e revisão."
order: 4
hero: ../../../assets/screenshots/console-theme-dusk-shelves.webp
heroAlt: "O modo console com o tema Dusk Shelves, um pacote de tema de console pequeno e completo: o nome, os dados e a sinopse de Castlevania: Symphony of the Night sobre a arte do próprio jogo, acima de prateleiras de capas."
og: /og/make-and-share.jpg
updated: 2026-12-22
highlights:
  - title: O código continua seu
    text: O add-on fica no seu repositório, sob a sua licença.
  - title: Uma pequena entrada
    text: A lista guarda quem é o dono e onde estão os arquivos.
  - title: Preso por SHA-256
    text: O que foi revisado é exatamente o que instala.
  - title: Verificado duas vezes
    text: Pelas mesmas verificações do app, e depois por um mantenedor.
faq:
  - q: Preciso da lista do Heronite para compartilhar um add-on?
    a: Não. Um arquivo de pacote ou, para um tema de desktop, um repositório público instala em qualquer PC. A lista coloca o seu add-on nas galerias **Obter mais** do app para todo mundo.
  - q: Quais sites podem hospedar o meu add-on?
    a: O seu repositório pode estar no GitHub, GitLab ou Codeberg. Cada endereço da sua entrada aponta para um commit dele, ou para um arquivo de um dos lançamentos.
  - q: O que acontece com as cópias instaladas se eu sair da lista?
    a: Elas continuam funcionando. Abra um pull request que apaga a sua entrada, e o add-on deixa de aparecer nas galerias.
  - q: Posso adicionar uma extensão que não seja tema nem fonte de metadados?
    a: Sim. Envie um pacote .heronite-ext com as permissões para revisão.
related:
  - /addons/extensions/
  - /addons/desktop-themes/
  - /addons/console-themes/
  - /addons/metadata-sources/
---

## Como posso compartilhar um add-on?

- **Como arquivo.** Envie o pacote: um `.heronite-ext`, `.heronite-theme`, um `.heronite-console-theme` ou o `.zip` de uma fonte. Qualquer pessoa instala com **Instalar de um arquivo…**.
- **De um repositório.** Coloque a pasta de um tema de desktop num repositório público. Qualquer pessoa instala com **☰ → Complementos → Temas → De um repositório…**.
- **Na lista do Heronite.** Adicione uma entrada no [heronite-addons](https://github.com/RafaelGoulartB/heronite-addons) e, depois da revisão, o seu add-on aparece em **Extensões**, **Obter mais temas** ou **Obter mais fontes** para todo mundo.

Você também pode publicar uma lista sua: um `index.json` no formato do Heronite, servido por https, que as pessoas adicionam em **Listas…** na galeria. A [referência de extensões](https://github.com/RafaelGoulartB/Heronite/blob/main/docs/extension/metadata-reference.md) (em inglês) traz o formato.

## Como funciona a lista do Heronite?

A lista não guarda o código de nenhum add-on. Cada add-on fica no repositório de quem fez. A lista tem um pequeno arquivo JSON por add-on que diz quem é o dono, onde está o repositório e onde estão os arquivos, presos a um commit com o SHA-256 deles.

O que foi revisado é exatamente o que instala. Se um arquivo muda depois da revisão, o SHA-256 não bate mais e o app recusa. Por isso, toda atualização passa por um novo pull request.

Os add-ons do próprio Heronite ficam no [heronite-addons-official](https://github.com/RafaelGoulartB/heronite-addons-official) e entram na lista do mesmo jeito que os de qualquer pessoa.

## Como coloco o meu add-on na lista?

### 1. Crie e empacote no seu repositório

- **Uma extensão**: siga a [referência de extensões](https://github.com/RafaelGoulartB/Heronite/blob/main/docs/extension/extensions.md) e empacote a pasta com `heronite-rs ext pack <folder> <out>` (`.heronite-ext`).
- **Um tema de desktop**: siga [Temas de desktop](/pt-br/addons/desktop-themes/#como-crio-um-tema-de-desktop) e rode `heronite-rs theme check <pasta>` e `heronite-rs theme pack <pasta>`. Faça commit do pacote `<id>-<versão>.heronite-theme`, ou anexe ele a um lançamento.
- **Um tema de console**: exporte e monte o pacote como em [Temas do modo console](/pt-br/addons/console-themes/#como-crio-um-tema-de-console). Faça commit do pacote `<id>-<versão>.heronite-console-theme` e da pasta ao lado.
- **Uma fonte de metadados**: escreva o `source.toml` e o `source.js` como em [Fontes de metadados](/pt-br/addons/metadata-sources/#como-escrevo-uma-fonte-de-metadados).

Dê push e anote o commit: os 40 dígitos hexadecimais dele.

### 2. Escreva a sua entrada

Faça um fork do [heronite-addons](https://github.com/RafaelGoulartB/heronite-addons) e adicione um arquivo com o id do seu add-on:

| Tipo | Arquivo |
|---|---|
| Extensões | `extensions/entries/<id>.json` |
| Tema de desktop | `themes/desktop/entries/<id>.json` |
| Tema de console | `themes/console/entries/<id>.json` |
| Fonte de metadados | `metadata/entries/<id>.json` |

A entrada de um tema de desktop:

```json
{
  "id": "neon-nights",
  "owner": "seu-login-do-github",
  "repository": "https://github.com/seu-login-do-github/neon-nights",
  "package": {
    "url": "https://raw.githubusercontent.com/seu-login-do-github/neon-nights/<commit>/neon-nights-1.0.0.heronite-theme",
    "sha256": "<sha256 do pacote>"
  },
  "preview": "https://raw.githubusercontent.com/seu-login-do-github/neon-nights/<commit>/preview.webp",
  "previewLight": "https://raw.githubusercontent.com/seu-login-do-github/neon-nights/<commit>/preview-light.webp"
}
```

A entrada de um tema de console tem o mesmo formato, sem `previewLight`. A de uma fonte de metadados lista o `source.toml` e o `source.js` em `files`, cada um com o endereço e o SHA-256.

Cada endereço aponta para o seu commit, ou para um arquivo de um dos seus lançamentos. `sha256sum <arquivo>` dá cada SHA-256. O nome, a versão e o resto são lidos dos próprios arquivos, e o `index.json` é refeito depois do merge, então não edite ele.

### 3. Abra um pull request

O workflow `check` então:

- baixa cada arquivo, confere o SHA-256 e verifica do jeito que o Heronite verifica: os arquivos, layouts, imagens e contraste de um tema, o JSON e as imagens de um tema de console, o manifesto de uma fonte;
- garante que cada endereço está preso a um commit e dentro do repositório que você indicou;
- numa atualização, confere se você é o dono da entrada e se a versão é maior;
- escreve um resumo com um link para o que mudou entre os dois commits.

### 4. A revisão

Depois, um mantenedor revisa o que uma máquina não consegue: a sua licença e a das suas fontes, o direito de usar as imagens, um nome sem marcas de terceiros, a qualidade e, numa fonte de metadados, o script e os sites que ela acessa. Depois do merge, o seu add-on aparece na galeria do Heronite.

## Como atualizo ou removo o meu add-on?

Uma atualização é o mesmo pull request de novo: um commit novo, um SHA-256 novo e uma versão maior. Para sair da lista, abra um pull request que apaga a sua entrada. As cópias instaladas continuam funcionando.

## Quais são as regras?

- Uma entrada por add-on, e o id dele nunca muda.
- Só o dono da entrada, ou um mantenedor, muda uma entrada.
- Nada fora das pastas `entries` muda sem um mantenedor.
- Informe os sites e as permissões que sua extensão usa.

O [guia de contribuição](https://github.com/RafaelGoulartB/heronite-addons/blob/main/CONTRIBUTING.md) do heronite-addons (em inglês) tem todos os passos.
