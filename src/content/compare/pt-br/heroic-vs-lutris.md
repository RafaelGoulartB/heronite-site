---
title: "Heroic ou Lutris no Linux e no Steam Deck? | Heronite"
description: "Compare Heroic e Lutris para jogar títulos da Epic, GOG e Battle.net no Linux e no Steam Deck. Veja quando usar cada um e como reunir as duas bibliotecas."
eyebrow: Launchers para Linux
headline: "Heroic ou Lutris no Linux e no Steam Deck?"
lead: "Para jogar o que você resgatou na Epic, GOG ou Amazon, comece pelo Heroic. Para um jogo antigo de Windows que exige um instalador específico, procure primeiro no Lutris. Dá para manter os dois."
navLabel: Heroic ou Lutris?
summary: "Escolha pela loja, pelo instalador e pela forma de jogar no Steam Deck. Veja como manter os jogos que já funcionam."
order: 4
updated: 2026-12-31
og: /og/heroic-vs-lutris.jpg
hero: ../../../assets/screenshots/library-grid.webp
heroAlt: "Biblioteca do Heronite com jogos de PC reunidos em uma grade de capas."
related:
  - /compare/heroic/
  - /compare/lutris/
  - /guides/steam-deck/
---

## Qual launcher combina com os jogos que eu tenho?

| O que você quer fazer | Por onde começar | Motivo |
| --- | --- | --- |
| Instalar um jogo grátis que resgatou na Epic | Heroic | Entre na conta e instale pela biblioteca da loja. |
| Jogar uma edição da GOG com versão nativa para Linux | Heroic | Confira as versões de Linux e Windows antes de escolher. |
| Instalar um jogo antigo de Windows em disco ou com instalador próprio | Lutris | Procure o instalador da sua edição e confira quais etapas ele automatiza. |
| Rodar um jogo que exige um emulador ou uma engine específica | Lutris | Escolha o programa que executa aquele jogo, chamado de runner. |
| Manter o que já funciona e navegar pelas duas bibliotecas com controle | Heronite | Importe os jogos e abra o modo console. |

O [Heroic](https://heroicgameslauncher.com/) roda em Linux, Windows e macOS. O [Lutris](https://lutris.net/about/) é voltado para Linux. Os dois rodam jogos de Windows pelo Wine. A compatibilidade depende da edição do jogo, das dependências e do sistema antitrapaça.

## O que muda entre Epic, GOG e Battle.net?

Imagine que você tem o mesmo jogo na Epic e na GOG. No Heroic, abra a edição da loja em que pretende jogar e confira as versões disponíveis e o suporte a saves na nuvem. Duas edições do mesmo jogo podem guardar o progresso em pastas diferentes.

Para a Battle.net, procure o aplicativo da loja no [catálogo de instaladores do Lutris](https://lutris.net/games/battlenet/). Depois, instale e atualize os jogos pelo próprio aplicativo da Blizzard. O Heronite também permite [instalar a Battle.net no Linux](/pt-br/guides/battle-net-on-linux/) em um prefixo do Wine separado.

## Qual usar no Steam Deck?

Se você sempre volta ao mesmo jogo, um atalho na Steam permite abri-lo direto no Modo Jogo. Se troca de jogo toda semana, pode ser mais prático adicionar só o launcher. Faça o primeiro teste no Modo Desktop, onde é mais fácil entrar na conta e ler mensagens de erro.

Se o jogo abre no desktop e falha pelo atalho, confira o destino do atalho antes de trocar o Proton. Quando ele aponta para um launcher nativo de Linux, abra o launcher diretamente. Escolha a versão do Proton para o jogo de Windows dentro dele.

## Posso juntar as bibliotecas do Heroic e do Lutris?

Sim. No Heronite para Linux, abra **Configurações → Apps conectados → Outros launchers**. Ative **Trazer os jogos dele** para Heroic e Lutris. Teste um jogo de cada biblioteca. Por exemplo, abra um jogo da Epic instalado pelo Heroic e depois um jogo do Lutris que usa um runner específico.

O Lutris continua abrindo os jogos importados dele, então mantenha-o instalado. A importação preserva os arquivos dos jogos e os scripts de instalação onde estão. Veja [o que o Heronite importa do Heroic](/pt-br/compare/heroic/) e [o que continua no Lutris](/pt-br/compare/lutris/). Para jogar com controle, siga o [guia do Steam Deck](/pt-br/guides/steam-deck/).
