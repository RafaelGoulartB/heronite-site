---
title: "Temas do modo console do Heronite: instale e compartilhe"
description: "Dê um visual novo ao modo console do Heronite: instale o Green Arc ou o Dusk Shelves, ou crie o seu tema nas Configurações, sem código, e compartilhe."
eyebrow: Add-ons
headline: "Temas para o *modo console*"
lead: "Um tema de console define as abas e os layouts do modo console, as capas, o fundo, as cores, as dicas de botões e o menu. Você cria um nas Configurações, sem código, e compartilha num arquivo só."
navLabel: Temas de console
summary: "Visuais novos para o modo da TV e do Steam Deck, feitos nas Configurações sem código. Instale o Green Arc, o Dusk Shelves ou o de qualquer pessoa."
order: 2
hero: ../../../assets/screenshots/console-theme-green-arc.webp
heroAlt: "O modo console com o tema Green Arc: capas em estojos verdes num arco com God of War III grande no centro sobre o seu reflexo, uma placa prateada com o nome e “12 of 25”, e dicas coloridas de A, X e Y num painel no canto."
og: /og/console-themes.jpg
updated: 2026-12-31
highlights:
  - title: Feito nas Configurações
    text: Mude qualquer opção, veja na hora e salve como tema.
  - title: Um arquivo para compartilhar
    text: Um pacote .heronite-console-theme instala em qualquer PC.
  - title: Troque do sofá
    text: O painel Personalizar da TV lista os temas que você instalou.
  - title: Nada é executado
    text: Um tema de console é configuração e imagens, verificados antes de instalar.
faq:
  - q: Qual a diferença entre um tema de console e um tema de desktop?
    a: Um tema de console muda só o modo console, o modo feito para controle na TV. Um [tema de desktop](/addons/desktop-themes/) muda o app no desktop. Eles se instalam em lugares diferentes e um não afeta o outro.
  - q: Preciso escrever JSON para criar um tema de console?
    a: Não. **Todas as opções** em Configurações → Modo console ajusta tudo, e **Exportar…** escreve o JSON para você. Você só acrescenta uma imagem de prévia e alguns dados para virar um pacote.
  - q: Um tema de console pode ter imagem de fundo própria?
    a: Sim. Coloque um WebP, PNG ou JPEG na pasta `images/` do pacote e indique no tema.
related:
  - /features/console-mode/
  - /addons/desktop-themes/
  - /addons/make-and-share/
---

## Como instalo um tema de console?

- **Pela lista do Heronite**: abra **Configurações → Modo console** e escolha **Obter mais temas**. Todo tema ali passou por revisão.
- **De um arquivo**: solte um arquivo `.heronite-console-theme` em **Configurações → Modo console** ou na biblioteca, ou escolha **Instalar de um arquivo…** em **Obter mais temas**.

Antes de instalar qualquer coisa, o Heronite mostra o tema, de onde ele vem e o que ele altera. Na TV, o painel **Personalizar** lista os temas que você instalou, para você trocar direto do sofá.

## Quais temas de console vêm do Heronite?

Dois, grátis sob a licença MIT, no [heronite-addons-official](https://github.com/RafaelGoulartB/heronite-addons-official/tree/main/themes/console).

### Green Arc

Inspirado na biblioteca de jogos do Xbox 360: capas em estojos verdes num arco largo, a do centro grande sobre o seu reflexo, uma placa prateada com o nome e a posição, as dicas de A, B, X e Y nas suas cores num painel no canto, e um controle discreto atrás dos jogos, sobre fundo grafite.

*O Green Arc está na imagem do topo desta página. Xbox é uma marca da Microsoft Corporation; este tema não é feito nem endossado pela Microsoft.*

### Dusk Shelves

Prateleiras de capas sobre a arte de cada jogo, no âmbar e ameixa do entardecer, com uma grade de capas para a biblioteca inteira. Ele também é um pacote pequeno e completo, então comece por ele quando for criar o seu.

![O modo console com o tema Dusk Shelves: o nome, o ano, a nota e a sinopse de Castlevania: Symphony of the Night sobre a arte do próprio jogo, acima de uma prateleira Continue jogando e de uma prateleira de favoritos.](../../../assets/screenshots/console-theme-dusk-shelves.webp)

*Dusk Shelves. As artes dos jogos pertencem às suas publicadoras.*

## O que um tema de console pode mudar?

| Parte | O que define |
|---|---|
| Abas | De 1 a 6 abas, cada uma com o seu layout e os seus jogos (todos, instalados, favoritos, um status, uma loja…) |
| Prateleiras | As fileiras de capas dos layouts Shelves, Cinema, Spotlight e Series X |
| Capas | Formato, tamanho, títulos, selos, cantos e foco |
| Fundo | A arte do jogo, a capa, capturas de tela, uma cor ou uma imagem própria, com escurecimento e desfoque |
| Interface | Cor de destaque, cores, fonte, tamanho, relógio e a barra de abas |
| Controles | As dicas de botões, o estilo delas e os sons de navegação |
| Páginas | A página do jogo, o menu ☰ e a tela enquanto um jogo abre |

Os layouts são Shelves, Spotlight, Cinema, Dashboard, Grid, Wheel, Carousel, Series X e Mundos.

Algumas opções existem para temas que imitam o visual de um console: o carrossel como um arco de capas com uma placa prateada para o nome, as dicas num painel no canto, A, B, X e Y nas cores clássicas, o nome da aba como título da página, e um controle grande e discreto atrás dos jogos. O Green Arc usa as cinco.

## Como crio um tema de console?

Você não precisa escrever o JSON à mão.

1. Abra **Configurações → Modo console**, escolha o tema mais próximo do que você quer e aperte **Todas as opções**. Cada mudança aparece na hora, na imagem ao lado das opções e na TV.
2. Aperte **Tema novo** para salvar com um nome, e depois **Exportar…** no card dele. Isso grava o tema inteiro em JSON.
3. Monte uma pasta para o pacote:

```text
meu-tema-de-console/
  console-theme.json   o export, com id, nome, versão e licença
  preview.webp         uma imagem do tema, 960 × 540
  images/              opcional: a imagem de fundo própria
  README.md            opcional
  LICENSE              opcional
```

4. Verifique e empacote num arquivo só:

```sh
heronite-rs theme check meu-tema-de-console   # lista o que estiver errado
heronite-rs theme pack meu-tema-de-console    # gera meu-tema-de-console-1.0.0.heronite-console-theme
```

O `id` tem de 2 a 40 letras minúsculas, números e hífens, e nunca muda: é por ele que as atualizações acham o tema. Ele não pode ser o id de um tema embutido, como `classic` ou `living-room`. Aumente a `version` (`1.0.0`, `1.0.1`, `1.1.0`) a cada lançamento.

Para ter um fundo próprio, coloque a imagem em `images/` e indique no tema:

```json
"background": { "source": "image", "image": "images/sky.webp" }
```

O [guia de temas de console](https://github.com/RafaelGoulartB/Heronite/blob/main/docs/extension/console-themes.md) (em inglês) lista cada opção e limite. Para colocar o seu tema na lista do Heronite, leia [Criar e compartilhar um add-on](/pt-br/addons/make-and-share/).

## Um tema de console é seguro?

Sim. Um tema de console é configuração e imagens, e o Heronite só lê. Ele não roda código, não acessa a rede e não lê seus arquivos. Antes de instalar, o Heronite confere os arquivos e os tamanhos, se as imagens são mesmo imagens e se o id não é o de um tema embutido.
