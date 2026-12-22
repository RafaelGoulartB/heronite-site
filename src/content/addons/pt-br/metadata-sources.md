---
title: "Fontes de metadados do Heronite: Wikipédia, VNDB, DLsite"
description: "Adicione sites à busca de metadados do Heronite: Wikipédia, VNDB para visual novels e DLsite para jogos doujin, ou escreva a sua própria fonte em JavaScript."
eyebrow: Add-ons
headline: "*Fontes* de metadados para o Heronite"
lead: "Uma fonte de metadados adiciona um site ou um banco de dados que o Heronite consulta sobre os seus jogos: sinopses, datas de lançamento, gêneros e imagens. Ela fica em Configurações → Metadados, ao lado das fontes embutidas."
navLabel: Fontes de metadados
summary: "Mais sites para sinopses, datas e artes: Wikipédia, VNDB para visual novels, DLsite para jogos doujin, ou a sua própria."
order: 3
og: /og/metadata-sources.jpg
updated: 2026-12-22
highlights:
  - title: Um clique para adicionar
    text: Obter mais fontes lista todas as fontes da lista do Heronite.
  - title: Na sua ordem, do seu jeito
    text: Ligue ou desligue uma fonte, mude a posição dela, dê uma chave.
  - title: Num sandbox
    text: Uma fonte só acessa os sites que declara, e nunca os seus arquivos.
  - title: Dois arquivos para escrever
    text: Um source.toml e um source.js curto.
faq:
  - q: Uma fonte de metadados vê a minha biblioteca inteira?
    a: "Não. Ela recebe só o jogo consultado: o nome, o ano, a plataforma, a loja, os ids que ele já tem e o nome do arquivo ou da pasta, nunca um caminho."
  - q: Por que uma fonte não acha o meu jogo?
    a: Algumas fontes só são consultadas quando as outras não acharam o jogo, e algumas só para certos jogos, como a VNDB para visual novels. Você também pode buscar numa fonte pelo nome na busca de metadados do jogo.
  - q: Uma fonte pode mostrar imagens adultas?
    a: Uma fonte pode marcar uma imagem como adulta. O Heronite esconde essa imagem e pega uma da próxima fonte, a não ser que **Permitir capas adultas** esteja ligado.
related:
  - /features/game-library/
  - /docs/metadata-and-art/
  - /addons/make-and-share/
---

## Como instalo uma fonte de metadados?

Abra **Configurações → Metadados** e escolha **Obter mais fontes**. Antes de instalar, o Heronite mostra a quais sites a fonte se conecta, o que ela lê dos seus jogos e as configurações que ela pede, como uma chave de API.

Depois de instalada, a fonte fica na sua lista como uma embutida. Você pode ligar ou desligar, pôr na ordem que preferir e mudar as configurações dela. Quando a lista tem uma versão mais nova, **Atualizações** mostra.

**Instalar de um arquivo…** recebe o `.zip` de uma fonte, ou o `source.toml` na pasta dela. O Heronite avisa que ninguém verificou uma fonte instalada assim.

## Quais fontes vêm do Heronite?

Quatro, no [heronite-addons-official](https://github.com/RafaelGoulartB/heronite-addons-official/tree/main/metadata). Nenhuma é feita pelo site que lê nem é afiliada a ele.

### PlayStation Store

Busque capas, fundos, logos e detalhes dos jogos de PS4 e PS5. Para importar horas de jogo e troféus, use [PlayStation Library](/pt-br/guides/playstation-library/).

### Wikipedia

Os primeiros parágrafos do artigo do jogo na Wikipédia como sinopse, no seu idioma quando a Wikipédia tem o artigo nele, senão em inglês. Ela também preenche a data de lançamento. Só é consultada quando as outras fontes não têm o jogo.

### VNDB

O Visual Novel Database, para visual novels e títulos japoneses, pela API pública, sem chave. Ela acha um jogo pelo nome em japonês, romaji ou inglês, ou por um id da VNDB como `v17`. Preenche a sinopse, a data de lançamento, os desenvolvedores, os temas, a nota, a capa e uma captura de tela como fundo.

### DLsite

Jogos doujin e indie, encontrados pelo código do produto na DLsite que está no título ou no nome da pasta, como `RJ01234567`. Foi escrita por lurebat. A DLsite não tem API, então a fonte lê os dados por trás das páginas dos produtos, que podem mudar ou parar de funcionar. Imagens de produtos sem classificação livre são marcadas como adultas.

## O que uma fonte pode preencher?

Uma fonte é de um destes três tipos:

| Tipo | Uso |
|---|---|
| Detalhes | Ajuda a decidir qual jogo é qual e preenche os campos dele |
| Imagens | Só imagens: capas, arte de fundo e logos |
| Extras | Preenche campos junto com as outras, sem decidir qual jogo é |

Ela pode preencher a sinopse, a data de lançamento, desenvolvedores, publicadoras, gêneros, temas, modos de jogo, plataformas, série, recursos, nota da crítica, classificação etária, capas, a arte de fundo e o logo.

Uma fonte pode ser consultada para todos os jogos, ou só para jogos emulados, jogos de certas plataformas ou jogos de certas lojas. Ela também pode esperar até as outras fontes não acharem o jogo.

## Uma fonte de metadados é segura?

Uma fonte roda um script, então o Heronite deixa ela num sandbox:

- Ela só acessa os sites que o `source.toml` declara, por `https`.
- Ela não lê seus arquivos, sua biblioteca nem as configurações de outras fontes.
- Ela recebe só o jogo consultado, nunca um caminho do seu PC.
- Cada chamada tem 10 segundos e 12 requisições. Uma fonte que falha 5 vezes seguidas para até você ligar de novo.

Na lista do Heronite, um mantenedor também lê o script de cada fonte e os sites que ela acessa antes de adicioná-la.

## Como escrevo uma fonte de metadados?

Uma fonte é uma pasta com dois arquivos. O `source.toml` diz o que ela é, o que preenche e quais sites pode acessar:

```toml
id = "exampledb"
name = "Example DB"
version = "1.0.0"
api = 1
author = "Seu nome"
kind = "details"

[provides]
fields = ["description", "releaseDate", "genres", "cover"]

[network]
hosts = ["api.example.org"]
images = ["images.example.org"]
rate = "2/s"
```

O `source.js` exporta `find`, que devolve os jogos que podem ser o procurado, e `fetch`, que devolve os detalhes de um jogo:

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

Instale com **Configurações → Metadados → Instalar de um arquivo…** e busque um jogo: a sua fonte responde junto com as outras. Depois de uma mudança, use **Atualizar a partir de um arquivo…** na linha dela.

O [guia de fontes de metadados](https://github.com/RafaelGoulartB/Heronite/blob/main/docs/extension/metadata.md) (em inglês) explica as configurações, para quais jogos uma fonte é consultada e cada função que o script pode chamar. Para colocar a sua fonte na lista do Heronite, leia [Criar e compartilhar um add-on](/pt-br/addons/make-and-share/).
