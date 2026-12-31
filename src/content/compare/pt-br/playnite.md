---
title: "Alternativa ao Playnite para Linux: Heronite vs Playnite"
description: "Alternativa ao Playnite para Linux: o Heronite é um launcher grátis e de código aberto para Linux e Windows. Compare e veja quando o Playnite é melhor."
eyebrow: Comparação
headline: "Heronite vs Playnite"
lead: "O Heronite é uma alternativa ao Playnite que roda no Linux e também no Windows, e roda jogos do Windows no Linux pelo Wine ou pelo Proton. O Playnite é só para Windows, com plugins e temas."
navLabel: Heronite vs Playnite
summary: "Heronite vs Playnite: qual serve para quem joga no Linux, para quem joga no Windows e para quem quer uma alternativa ao Playnite."
order: 1
hero: ../../../assets/screenshots/collection.webp
heroAlt: "A Coleção do Heronite: capas de jogos agrupadas em Jogando e Em andamento, com o tempo de jogo embaixo de cada uma, e ELDEN RING aberto com capa, botão Jogar, detalhes e uma linha do tempo das sessões de jogo."
og: /og/playnite.jpg
updated: 2026-12-31
highlights:
  - title: Importa do Playnite
    text: Importe jogos, notas, imagens e sessões do Game Activity no Windows.
  - title: Wine e Proton embutidos
    text: No Linux, escolha uma versão do Wine ou do Proton para cada jogo.
  - title: Encontre tudo rápido
    text: Ctrl+K abre qualquer jogo, página ou ação.
  - title: Presets salvos
    text: Guarde filtros e ordenação como presets, como Jogando agora, Pendentes ou Finalizado.
faq:
  - q: Qual launcher posso usar no lugar do Playnite no Linux?
    a: O Heronite, que reúne suas lojas, emuladores e seus próprios jogos numa biblioteca só. O Heroic e o Lutris também rodam no Linux.
  - q: O Heronite tem extensões e temas como o Playnite?
    a: Sim. O Heronite tem [extensões e temas próprios](/addons/). Plugins do Playnite precisam de uma versão para o Heronite.
  - q: O Heronite funciona no Steam Deck?
    a: Sim. Ele roda como AppImage no Modo Desktop do SteamOS, e no Modo Jogo como jogo não Steam. Veja o [guia do Steam Deck](/guides/steam-deck/).
related:
  - /features/stores/
  - /features/emulation/
  - /compare/heroic/
---

## Heronite vs Playnite: comparação de recursos

| | Heronite | Playnite |
|---|---|---|
| Plataformas | Linux e Windows 10/11 | Windows 10/11 |
| Licença | GPL-3.0 | MIT |
| Feito com | Rust, renderizado pela GPU, sem navegador embutido | C# e WPF |
| Biblioteca da Steam | Sim, sem login | Sim |
| Epic e GOG | Sim | Sim |
| Battle.net, EA app, Ubisoft Connect | Sim, pelo Wine no Linux | Sim |
| Emulação | Sim | Sim |
| Controle do tempo de jogo | Estatísticas e um diário | Sim |
| Modo console | Sim, com temas | Sim, modo tela cheia |
| Complementos | [Extensões do Heronite](/pt-br/addons/extensions/) | Plugins e scripts |
| Temas | Desktop e modo console | Sim |
| Roda jogos do Windows no Linux | Sim, pelo Wine ou pelo Proton | Não se aplica |
| Importar do outro launcher | Sim, no Windows | Não se aplica |

A coluna do Playnite vem do [playnite.link](https://playnite.link) e do [repositório do Playnite](https://github.com/JosefNemec/Playnite), atualizados até novembro de 2026.

## O Playnite vai ter versão para Linux?

Ainda não. O README do Playnite lista o Windows 10 ou 11, e ele é feito em WPF, um framework do Windows. O desenvolvedor está reescrevendo o Playnite do zero para a versão 11.

Em [uma discussão no GitHub](https://github.com/JosefNemec/Playnite/issues/59), em novembro de 2025, ele escreveu que planejava migrar para o Linux em 2026, depois do Playnite 11, e tentar fazer uma versão para Linux. Não encontramos nenhuma versão para Linux lançada até novembro de 2026.

## O que o Heronite e o Playnite têm em comum?

Os dois são gratuitos e de código aberto. Os dois reúnem jogos de várias lojas numa biblioteca só, registram o tempo de jogo, aceitam emuladores e têm um modo de tela cheia pensado para controle.

## Qual escolher?

### Escolha o Playnite se…

- **Você depende de plugins, scripts ou de um tema da comunidade.** O Playnite aceita plugins, scripts em PowerShell e temas.
- **Você tem uma configuração de emuladores já ajustada.** O site do Playnite descreve uma variedade de emuladores de console, então compare antes de trocar de launcher.
- **Você quer um projeto com longo histórico.** O Playnite é o projeto mais antigo.

### Escolha o Heronite se…

- **Você usa Linux, ou faz dual boot.** Um app nativo roda nos dois sistemas, e **Configurações → Nuvem** mantém a mesma biblioteca em cada um.
- **Você quer que jogos do Windows rodem pelo Wine ou pelo Proton.** Defina uma versão e um prefixo Wine (uma pasta que funciona como um Windows só daquele jogo) por jogo, com versões do [Gerenciador do Wine](/pt-br/features/wine-and-proton/).
- **Você quer um app nativo em Rust.** Sem navegador embutido, e cerca de 150 MB de RAM parado ([desempenho](/pt-br/features/performance/)).
- **Você quer um histórico de jogo.** O Heronite registra cada sessão e mostra [estatísticas](/pt-br/features/play-time-tracking/), uma meta anual de backlog, um diário e uma retrospectiva do ano.
- **Você joga jogos de emulador.** O Heronite [detecta seus emuladores](/pt-br/features/emulation/), como RetroArch, Dolphin, PCSX2 e DuckStation, e escaneia suas pastas de ROMs.
- **Você quer mais fontes no Linux.** O Heronite roda os apps das lojas Battle.net, EA, Ubisoft e Rockstar, e importa jogos do Heroic, Lutris, Bottles e Faugus.

![A tela inicial do modo console do Heronite, com um jogo em destaque grande e uma prateleira Continuar jogando com capas.](../../../assets/screenshots/console-home.webp)

*Início do modo console: um jogo em destaque e uma prateleira para continuar jogando.*

## E se eu estiver saindo do Windows para o Linux?

Você pode importar um **backup ZIP do Playnite 10** no Linux ou no Windows, mesmo sem o Playnite instalado.

1. Ao fazer o backup no Playnite, inclua a biblioteca. Confira se o ZIP contém `library/games.db`. Um backup só das configurações não inclui jogos.
2. No Heronite, abra **Configurações → Apps conectados → Outros launchers**. Em Playnite, clique em **Escolher ZIP…** e abra o backup.
3. Confira o total de jogos, filtre os que quer trazer e clique em **Importar**.

![Filtros e contagem de jogos encontrados no backup do Playnite.](../../../assets/screenshots/playnite-backup.webp)

O ZIP traz os dados da biblioteca. Copie os [saves](/pt-br/features/saves-and-backups/) à parte e instale os jogos no novo PC.

No Linux, conecte as lojas no Heronite e teste um jogo primeiro. Para um título exclusivo de Windows, escolha [Wine ou Proton](/pt-br/features/wine-and-proton/) e confira se a partida abre no ponto certo. Um atalho que depende do Playnite no Windows precisa de uma forma de execução no Linux.

## Como migrar do Playnite para o Heronite?

No Windows, o Heronite também pode importar jogos de lojas e jogos que não estão instalados. A importação só lê os arquivos do Playnite.

1. **Faça login nas suas lojas.** Abra **Lojas** (<kbd>Ctrl</kbd> <kbd>4</kbd>) e faça login na Epic Games, GOG e Amazon Games. A Steam não pede login.
2. **Importe os jogos do Playnite.** Feche o Playnite e, em **Configurações → Apps conectados → Outros launchers**, marque **Trazer os jogos dele** embaixo do Playnite. Os jogos instalados no Playnite aparecem com capas e tempo de jogo, e continuam abrindo pelo Playnite.
3. **Adicione os outros jogos.** Aperte <kbd>Ctrl</kbd> <kbd>N</kbd> para adicionar um programa, ou escolha **Adicionar de uma pasta** no menu ☰ para adicionar todos os jogos de uma pasta.
4. **Detecte seus emuladores e escaneie suas pastas de ROMs.** Na página **Emuladores** (<kbd>Ctrl</kbd> <kbd>5</kbd>), clique em **Detectar emuladores** e depois em **Escanear agora**.

O Heronite pode trazer notas, status de conclusão, imagens e sessões registradas pelo Game Activity. Para as conquistas, use a [extensão Import PA Achievements](/pt-br/addons/extensions/) com o CSV exportado pelo PlayniteAchievements.

No Windows, o Heronite adiciona os jogos instalados pelo Epic Games Launcher, pelo GOG Galaxy ou pelo app da Amazon Games, sem baixar de novo. Para jogos da Epic que você nunca jogou no Heronite, ele pode trazer o tempo de jogo que a Epic registrou.

**Próximo:** [baixe o Heronite](/pt-br/download/) para Linux ou Windows e leia [Primeiros passos](/pt-br/docs/getting-started/).
