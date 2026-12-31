---
title: "Temas de desktop para o Heronite: instale ou crie o seu"
description: "Veja seis temas gratuitos para o Heronite, incluindo Circuit, Folio e Vista. Escolha uma paleta, instale um tema ou crie o seu para Linux e Windows."
eyebrow: Add-ons
headline: "*Temas* de desktop para o Heronite"
lead: "Um tema de desktop muda as cores, as fontes e os ícones do Heronite, e pode organizar a janela, a página do jogo e as capas do seu jeito. É texto e imagens: nada nele é executado."
navLabel: Temas de desktop
summary: "Cores, fontes, ícones e layouts para o app no desktop. Instale pela lista do Heronite, de um arquivo ou de um repositório."
order: 1
hero: ../../../assets/screenshots/theme-circuit.webp
heroAlt: "Circuit · Uma grade compacta de capas com ícones em pixel art e controles na barra inferior."
og: /og/desktop-themes.jpg
updated: 2026-12-31
highlights:
  - title: Três jeitos de instalar
    text: Pela lista do Heronite, de um arquivo ou de um repositório público.
  - title: Mais que cores
    text: Fontes, ícones, um fundo e layouts para a janela, a página do jogo e as capas.
  - title: Variantes e opções
    text: Escolha as paletas e as opções de um tema em Personalizar.
  - title: Nada é executado
    text: Um tema é texto e imagens, verificados antes de instalar.
faq:
  - q: Um tema de desktop muda o modo console?
    a: Não. O modo console tem temas próprios, feitos nas Configurações. Veja [Temas do modo console](/addons/console-themes/).
  - q: Como volto ao visual do próprio Heronite?
    a: Abra ☰ → Complementos → Temas e escolha **Usar tema padrão**. Remover o tema em uso também traz de volta o visual do Heronite.
  - q: E se um tema fizer o Heronite fechar?
    a: O Heronite desliga esse tema na próxima vez que abrir, então você nunca fica preso. O modo de segurança abre com os temas de desktop desligados.
  - q: Um tema funciona no Linux e no Windows?
    a: Sim. Um tema é a mesma pasta de arquivos nos dois sistemas.
related:
  - /addons/console-themes/
  - /addons/make-and-share/
  - /features/game-library/
---

## Como instalo um tema de desktop?

Abra **☰ → Complementos → Temas**. Há três caminhos:

- **Obter mais temas** mostra os temas da lista do Heronite, com uma prévia de cada um. Eles passaram por revisão, e o Heronite confere cada pacote com a lista antes de instalar.
- **Instalar de um arquivo…** recebe um arquivo `.heronite-theme` que alguém te mandou.
- **De um repositório…** recebe o endereço de um repositório público no GitHub, GitLab, Codeberg ou Bitbucket. Se o repositório tiver vários temas, cole o endereço da pasta do tema, como `…/tree/main/meu-tema`.

Antes de instalar qualquer coisa, o Heronite mostra o tema, de onde ele vem e o que ele altera. Escolha **Instalar e aplicar** para usar na hora, ou **Apenas instalar**.

## Quais temas vêm do Heronite?

Os seis [temas oficiais](https://github.com/RafaelGoulartB/heronite-addons-official/tree/main/themes/desktop) são gratuitos sob a licença MIT. Cada um se adapta à janela e oferece três paletas de cores. As artes dos jogos pertencem às respectivas publicadoras.

### Circuit

Uma grade compacta de capas com ícones em pixel art e controles na barra inferior.

### Folio

Capas emolduradas sobre papel ou madeira de nogueira, com a lista de jogos ao lado.

![Folio · Black Myth: Wukong](../../../assets/screenshots/theme-folio.webp)

### Vista

A arte do jogo ocupa a janela de ponta a ponta, com uma faixa de capas à direita.

![Vista · No Man’s Sky](../../../assets/screenshots/theme-vista.webp)

### Bento Grid

Uma grade flexível reúne capa, arte e histórico de partidas em blocos separados.

![Bento Grid · Hades II](../../../assets/screenshots/theme-bento-grid.webp)

### Classic Client

Um banner panorâmico acima da barra de jogar, com a biblioteca à esquerda.

![Classic Client · Lies of P](../../../assets/screenshots/theme-classic-client.webp)

### Frosted Glass

Painéis translúcidos que assumem as cores da arte do jogo.

![Frosted Glass · Dave the Diver](../../../assets/screenshots/theme-frosted-glass.webp)

## O que um tema pode mudar?

- **Cores**, para o esquema escuro, o claro ou os dois. Quando o tema tem só um, ele aparece nesse.
- **Variantes** (outras paletas) e **opções** (chaves e escolhas), que você escolhe em **Personalizar**.
- **Fontes**, **ícones** e uma **imagem de fundo**.
- **Layouts** para a janela, a página do jogo (Visão de foco), as capas e o painel do jogo que abre na grade. Um tema sem layouts mantém o layout do próprio Heronite com as cores dele.
- **Um visual recomendado** para as capas: cantos, densidade e o que aparece nelas. **Aplicar visual recomendado do tema** aplica esse visual; até lá, ficam as suas escolhas.

## Um tema de desktop é seguro?

Sim. Um tema é uma pasta de arquivos de texto e imagens, e o Heronite só lê. Ele não roda código, não acessa a rede e não lê seus arquivos.

O Heronite verifica cada pacote antes de instalar: os arquivos e os tamanhos, se os layouts usam só elementos conhecidos e se as imagens, fontes e ícones não trazem mais nada. Se uma cor deixaria o texto difícil de ler, o Heronite ajusta essa cor.

Um tema da lista do Heronite fica preso aos seus arquivos pelo SHA-256: um arquivo que mudou depois da revisão é recusado. Um tema de um arquivo ou de um repositório também instala, e o Heronite avisa que ninguém o verificou.

## Como crio um tema de desktop?

Você precisa de um editor de texto e do Heronite. Dois comandos começam um tema e abrem o Heronite desenhando ele:

```sh
heronite-rs theme new meu-tema --name "Meu Tema" --author "Seu nome"
heronite-rs --theme-dev meu-tema
```

Cada vez que você salva um arquivo em `meu-tema/`, a janela atualiza. Você também pode vincular a pasta em **☰ → Complementos → Temas → Vincular pasta…**. No Flatpak, escreva `flatpak run app.heronite.Heronite` no lugar de `heronite-rs`.

As cores ficam no `theme.toml`:

```toml
[palette.dark]
page = "#1b2838"     # o fundo da janela
panel = "#171d25"    # os painéis laterais e o cabeçalho
text = "#dcdedf"
accent = "#66c0f4"   # links, seleção, destaques
```

Quando estiver do jeito que você quer, verifique e empacote num arquivo só:

```sh
heronite-rs theme check meu-tema   # lista o que estiver errado
heronite-rs theme pack meu-tema    # gera meu-tema-0.1.0.heronite-theme
```

O [guia de temas](https://github.com/RafaelGoulartB/Heronite/blob/main/docs/extension/themes.md) (em inglês) explica cada chave, os arquivos de layout e os limites. Para colocar o seu tema na lista do Heronite, leia [Criar e compartilhar um add-on](/pt-br/addons/make-and-share/).
