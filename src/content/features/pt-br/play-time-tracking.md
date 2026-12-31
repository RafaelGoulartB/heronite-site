---
title: "Como ver as horas jogadas no PC, na Steam e fora dela | Heronite"
description: "Acompanhe o tempo de jogo da Steam, Epic, GOG e emuladores no Linux e Windows. Veja horas por jogo, sessões, estatísticas da semana e a retrospectiva do ano."
eyebrow: Rastreamento de tempo de jogo
headline: "Rastreie o tempo de jogo, as estatísticas e a retrospectiva do ano"
lead: "O Heronite conta o tempo de jogo de todo jogo que você abre por ele, de qualquer loja, no Linux e no Windows. Não precisa configurar nada nem criar conta."
navLabel: Tempo de jogo
summary: "Cada sessão registrada, estatísticas por semana, mês e ano, uma meta anual de backlog e uma retrospectiva do ano para compartilhar."
order: 6
hero: ../../../assets/screenshots/statistics.webp
heroAlt: "A Visão geral das Estatísticas do Heronite em outubro de 2026: 32h 56m de tempo jogado, uma sequência de 16 dias e 61 sessões, cartões de Jornadas, Meta de 2026, Descobertas e Álbum, e um gráfico colorido dia a dia das horas por jogo."
og: /og/play-time-tracking.jpg
updated: 2026-12-31
highlights:
  - title: Semana, mês, ano
    text: Tempo total, sequências e um gráfico dia a dia de cada período.
  - title: Meta anual de backlog
    text: Defina quantos jogos zerar neste ano e acompanhe seu ritmo.
  - title: A retrospectiva do seu ano
    text: Stories em tela cheia do seu ano, com um cartão para compartilhar.
  - title: Capturas com F10
    text: O Heronite guarda cada captura no jogo que você está jogando.
faq:
  - q: O Heronite conta o tempo de jogo dos jogos de emulador?
    a: Sim. O Heronite registra jogos de emulador como qualquer outro jogo que você abre por ele.
  - q: O Heronite serve como organizador de backlog?
    a: Sim. Marque os jogos como Planejo jogar, Jogando, Zerado ou Abandonado, e defina uma meta anual de jogos zerados.
  - q: O meu histórico de jogo é enviado para algum lugar?
    a: Não. O Heronite salva as sessões como arquivos JSON simples na pasta de dados, no seu PC. Veja [Arquivos e pastas](/docs/files-and-folders/).
  - q: O Heronite importa capturas de tela de outras ferramentas?
    a: Sim. O Heronite lê uma pasta com uma subpasta por jogo, como as capturas da Xbox Game Bar, e as associa aos jogos pelo nome.
related:
  - /features/game-library/
  - /features/saves-and-backups/
  - /features/console-mode/
---

O tempo de jogo aparece embaixo de cada capa, nos detalhes do jogo, na linha do tempo dele e na página dele no modo console.

O Heronite salva tudo no seu PC como arquivos JSON simples, sem telemetria. Para fazer backup, veja [saves e backups](/pt-br/features/saves-and-backups/).

## Como ver as horas jogadas fora da Steam?

Se o jogo veio da Epic ou da GOG, entre na sua conta em **Lojas**. Para um jogo instalado por conta própria, aperte <kbd>Ctrl</kbd> <kbd>N</kbd> e [adicione o executável à Coleção](/pt-br/features/game-library/).

Abra o jogo pelo Heronite, jogue e feche normalmente. Confira a duração da sessão na linha do tempo do jogo. Para comparar com outros jogos, abra **Estatísticas** e escolha **Todo o período**.

O registro fica no Heronite. [Adicionar o jogo à Steam](/pt-br/guides/add-non-steam-games/) cria um atalho e não transfere essas horas para o perfil da Steam. Sessões antigas abertas por fora só entram no histórico se a loja ou o launcher de origem fornecer esses dados.

Você pode ativar o registro de partidas iniciadas fora do Heronite para jogos de qualquer loja. Mantenha o Heronite aberto enquanto joga. Se o launcher fechar assim que o jogo abrir, ajuste como o Heronite identifica o processo desse jogo.

## Onde vejo minhas estatísticas de jogo?

Abra **Estatísticas** com <kbd>Ctrl</kbd> <kbd>6</kbd>. Escolha **Semana**, **Mês**, **Ano** ou **Todo o período** no topo e use as setas para mudar de período. A aba **Visão geral** mostra:

- O tempo total jogado, comparado com o período anterior
- Dias jogados, a sua sequência de jogo e o número de sessões
- O seu dia mais cheio e seus jogos mais jogados
- Um **gráfico dia a dia** em que cada cor é um jogo diferente

As outras abas:

- **Jornadas** mostra seus jogos ao longo do tempo e quais você jogou ao mesmo tempo.
- **Pendentes** acompanha a sua meta e os jogos que você zerou.
- **Descobertas** aponta coisas como voltar a um jogo antigo depois de meses longe.
- **Álbum** reúne as capturas de tela que você tirou.

## Como defino uma meta anual de backlog?

1. Abra **Estatísticas** (<kbd>Ctrl</kbd> <kbd>6</kbd>) e a aba **Pendentes**.
2. Defina uma meta para o ano com os botões de menos e de mais.

Um anel de progresso mostra quantos jogos você zerou, se está no caminho e que ritmo precisa ter. O Heronite compara as suas horas com o **[How Long To Beat](https://howlongtobeat.com)**.

![A aba Pendentes do Heronite em 2026: 9 jogos zerados, um anel mostrando 9 de uma meta de 12, uma linha do tempo de jogos zerados e abandonados ao longo dos meses e uma barra com todos os status da Coleção inteira.](../../../assets/screenshots/stats-backlog.webp)

*A aba Pendentes com o anel da meta e a linha do tempo dos jogos zerados.*

Abaixo do anel:

- Uma linha do tempo do ano, com jogos zerados acima da linha e abandonados abaixo
- As horas que você colocou nos jogos que zerou e nos que abandonou
- Quantos dias você leva da primeira sessão até zerar (a mediana)
- A sua fila de Planejo jogar e quanto tempo ela levaria no seu ritmo habitual

## Como abro a retrospectiva do meu ano de jogos?

Abra o banner da página **Estatísticas**, ou aperte <kbd>Ctrl</kbd> <kbd>K</kbd> e digite "Retrospectiva do ano". O Heronite mostra o seu ano em **sete stories de tela cheia**, no fim do ano ou a qualquer momento antes.

![O primeiro story da retrospectiva do ano, Seu 2026 em jogos, com o número de dias, jogos e sessões ao lado de um mural de capas de jogos.](../../../assets/screenshots/year-in-review.webp)

*O primeiro story, sobre um mural de capas.*

Os stories mostram o seu mês mais cheio, a maior sequência, a maior pausa e o jogo do ano. Os últimos mostram quando você costuma jogar e depois um encerramento. **Copiar resumo** copia um texto curto do seu ano para postar onde quiser.

![O último story da retrospectiva do ano, Fim de papo, com o número de capturas de tela tiradas, a lista de jogos zerados e um cartão para compartilhar com o total de horas e os três jogos mais jogados.](../../../assets/screenshots/year-in-review-wrap.webp)

*O último story termina com um cartão do seu ano, pronto para compartilhar.*

## Como registrar o momento de uma conquista?

Em **Configurações → Conquistas**, escolha se quer uma captura de tela a cada conquista ou só nas raras. No Linux, você também pode salvar um replay de 30 segundos. Reveja esses momentos no Diário e na retrospectiva do ano.

Para conquistas locais, a página do jogo mostra onde o Heronite procurou os arquivos. Ele só lê esses arquivos e conserva seu progresso mesmo se um save desaparecer.

![Opções de captura ao desbloquear conquistas.](../../../assets/screenshots/achievement-moments.webp)

## Como adiciono anotações e capturas de tela ao meu histórico de jogo?

Cada jogo tem um **diário** para anotações, como onde você parou. Ele fica na mesma linha do tempo das suas sessões.

Para capturas de tela, aperte <kbd>F10</kbd> durante o jogo. O Heronite associa a captura ao jogo, e você pode mudar a tecla em **Configurações → Capturas de tela**. A aba **Álbum** e a página de cada jogo mostram o que você capturou.

Próximo: [baixe o Heronite](/pt-br/download/).
