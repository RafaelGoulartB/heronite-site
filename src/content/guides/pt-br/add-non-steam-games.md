---
title: "Como adicionar jogos da Epic e da GOG à Steam no PC e Deck"
description: "Crie atalhos para jogos da Epic e da GOG na biblioteca da Steam. Abra pelo Modo Jogo do Steam Deck e resolva atalhos que sumiram ou pararam de funcionar."
eyebrow: Guia da Steam
headline: "Como adicionar jogos da Epic e da GOG à Steam"
lead: "No Heronite, abra o menu de ações de um jogo instalado e escolha Adicionar à Steam. O atalho abre a cópia que já está no seu PC. A licença continua na loja em que você comprou o jogo."
navLabel: Jogos da Epic e da GOG na Steam
summary: "Abra jogos de outras lojas pela Steam no Linux, no Windows e no Steam Deck com os ajustes que você já usa."
order: 10
updated: 2026-12-22
hero: ../../../assets/screenshots/tour-focus.webp
heroAlt: "Jogo selecionado no modo Foco do Heronite, com o botão Jogar e as ações logo abaixo da capa."
og: /og/add-non-steam-games.jpg
related:
  - /guides/steam-deck/
  - /features/play-time-tracking/
  - /features/saves-and-backups/
---

## Como colocar um jogo de outra loja na biblioteca da Steam?

1. Abra a Steam no dispositivo em que pretende jogar e entre na sua conta.
2. No Heronite, abra **Lojas** e conecte a [Epic Games](/pt-br/guides/epic-games-on-linux/) ou a [GOG](/pt-br/guides/gog-on-linux/). Instale o jogo se precisar. Abra pelo Heronite uma vez, conclua a configuração inicial e feche o jogo.
3. Nas ações do jogo instalado, escolha **Adicionar à Steam**. Se o Heronite pedir para fechar a Steam, saia completamente do aplicativo da Steam e repita esse passo.
4. Abra a Steam de novo, procure o título na biblioteca e clique em **Jogar**.

Se você tem o mesmo jogo na Epic e na Steam e quer abrir a cópia da Epic, crie o atalho a partir da entrada da Epic no Heronite. Confira qual edição abriu antes de continuar uma partida.

## E se o jogo tiver um executável próprio?

Para criar um atalho simples, a própria Steam oferece **Jogos → Adicionar um jogo não Steam à minha biblioteca**. Selecione o programa no disco. Veja as [instruções da Steam](https://help.steampowered.com/pt-br/faqs/view/4B8B-9697-2338-40EC).

Se o jogo já funciona com um prefixo específico do Wine no Heronite, escolha **Adicionar à Steam** nas ações dele. O atalho chama o Heronite com o identificador daquele jogo e preserva os [ajustes do Wine](/pt-br/features/wine-and-proton/) que você testou.

## No Steam Deck, adiciono o jogo ou o Heronite?

Crie os atalhos individuais no Modo Desktop. Volte ao Modo Jogo e procure a seção de jogos não Steam da biblioteca. É prático para ter seus favoritos à mão.

Para uma coleção grande, [adicione o próprio Heronite à Steam](/pt-br/guides/steam-deck/) com a opção de inicialização `--console`. Você poderá navegar por todas as lojas com o controle a partir de um único atalho.

## Por que o atalho sumiu ou deixou de abrir o jogo?

- **O jogo não aparece na Steam.** Reinicie a Steam, limpe os filtros da biblioteca e confira se você está no dispositivo e na conta em que criou o atalho.
- **Você mudou o AppImage de lugar.** No Linux, o atalho usa o caminho do AppImage. Mova o arquivo para uma pasta definitiva. No Heronite, escolha **Remover da Steam** e adicione o jogo de novo.
- **O jogo pede login.** Abra o jogo pelo Heronite e conclua o login na loja de origem. No Steam Deck, faça isso no Modo Desktop.
- **O progresso não aparece.** O atalho não transfere a licença nem ativa a Nuvem Steam. Confira os [saves na nuvem da loja e os backups locais](/pt-br/features/saves-and-backups/) antes de iniciar outra partida.

Para desfazer a mudança, escolha **Remover da Steam** nas ações do jogo. Isso remove o atalho e mantém o jogo instalado.
