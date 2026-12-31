---
title: "Launcher para reunir seus jogos no Linux e Windows | Heronite"
description: "Gerencie todos os jogos de PC numa biblioteca no Linux e no Windows. Agrupe, filtre e edite em lote jogos da Steam, Epic, GOG, Amazon e emuladores."
eyebrow: Biblioteca de jogos
headline: "Um gerenciador de biblioteca de jogos para Linux e Windows"
lead: "O Heronite é um launcher de jogos e gerenciador de biblioteca para Linux e Windows. A Coleção reúne todas as lojas, emuladores e jogos avulsos em um só lugar."
navLabel: Biblioteca de jogos
summary: "Uma Coleção para todas as lojas, emuladores e jogos avulsos, com presets, grupos, edição em lote e paleta de comandos."
order: 1
hero: ../../../assets/screenshots/focus-ori.webp
heroAlt: "Modo Foco do Heronite com Ori and the Will of the Wisps, capa, capturas e estimativas do How Long To Beat."
og: /og/game-library.jpg
updated: 2026-12-31
highlights:
  - title: Agrupe do seu jeito
    text: Por status, loja, gênero ou série, em lista ou em grade.
  - title: Presets salvos
    text: Guarde filtros e ordenações como Jogando agora, Pendentes ou Finalizados.
  - title: Encontre tudo rápido
    text: A busca perdoa erros de digitação, e Ctrl+K abre qualquer jogo, página ou ação.
  - title: Um diário para cada jogo
    text: Escreva anotações na mesma linha do tempo das suas sessões de jogo.
faq:
  - q: Posso usar o Heronite no Steam Deck?
    a: Sim. O Heronite roda no SteamOS como AppImage. O [guia do Steam Deck](/guides/steam-deck/) mostra a configuração.
  - q: Importar do Heroic ou do Lutris altera os arquivos deles?
    a: Não. O Heronite só lê os arquivos do outro launcher e não altera nada.
  - q: O Heronite encontra capas para jogos de emulador?
    a: Sim. Todo jogo adicionado de uma pasta de ROMs recebe arte. Uma chave gratuita do SteamGridDB acrescenta capas da comunidade.
  - q: Dá para desfazer uma edição em lote?
    a: Sim. Aperte Ctrl+Z para desfazer a última mudança.
related:
  - /features/stores/
  - /features/play-time-tracking/
  - /docs/getting-started/
---

## Como reunir todos os meus jogos em uma Coleção?

- **Steam:** o Heronite traz suas bibliotecas da [Steam](/pt-br/features/stores/) sem login.
- **Epic Games, GOG e Amazon Games:** faça login na página **Lojas** e o Heronite adiciona a biblioteca inteira, instalada ou não.
- **Battle.net, EA app, Ubisoft Connect e Rockstar Games:** os jogos que você instala em cada app da loja aparecem. No Linux, o app da loja roda no seu próprio prefixo Wine (uma pasta que funciona como um Windows só daquele app).
- **Microsoft Store e PC Game Pass (Windows):** o Heronite adiciona os jogos instalados pelo app Xbox, sem login.
- **Emuladores:** o Heronite [detecta](/pt-br/features/emulation/) os emuladores e escaneia suas pastas de ROMs.
- **Outros launchers:** os jogos do Heroic, Lutris, Bottles e Faugus no Linux, e os do Playnite no Windows, são importados e ficam sincronizados.

## Preciso reinstalar meus jogos para juntar as bibliotecas?

Comece pelo que já está instalado. Se você joga pela Steam e usa o Lutris para um jogo antigo, deixe os dois instalados. No Linux, abra **Configurações → Apps conectados → Outros launchers** e ative a importação do Lutris. Abra o jogo pela Coleção para testar. O Lutris continua cuidando da configuração que você já usava.

Para decidir como trazer os outros jogos, veja [quando usar Heroic ou Lutris](/pt-br/compare/heroic-vs-lutris/) ou [como importar do Playnite no Linux ou no Windows](/pt-br/compare/playnite/).

Para jogos de console adaptados ao PC, [importe a biblioteca do RecompLauncher ou Quiver](/pt-br/guides/import-recomps/) e aproveite as pastas existentes e as horas já registradas.

## Como organizar jogos que ainda não instalei?

Abra **Adicionar jogo → Sem arquivos ainda** e informe o nome. O jogo entra como **Planejo jogar**. Use o filtro de status para ver a fila. [Extensões](/pt-br/addons/extensions/) também podem adicionar filtros e opções de ordenação.

## Como adicionar um jogo que não é de uma loja?

Aperte <kbd>Ctrl</kbd> <kbd>N</kbd> (ou **Adicionar um jogo**) para adicionar:

- Um programa do Windows (`.exe`), que no Linux roda com [Wine ou Proton](/pt-br/features/wine-and-proton/)
- Um programa nativo do Linux, um AppImage ou um script de inicialização
- Um jogo de navegador, pelo endereço dele
- Uma ROM, ou uma pasta inteira de ROMs

Para adicionar vários jogos de uma vez, escolha **Adicionar de uma pasta** no menu ☰.

![A janela de adicionar jogo com campos para o título, a arte quadrada e o fundo, a plataforma, o prefixo Wine e a versão do Proton, e o programa a executar.](../../../assets/screenshots/add-game.webp)

*Adicionando um jogo do Windows no Linux.*

## Software

Quer abrir o OBS antes de jogar sem contar esse tempo nas [estatísticas](/pt-br/features/play-time-tracking/)? Abra **☰ → Software**, escolha um programa detectado ou use **Adicionar um programa…**. Também funciona com gerenciadores de mods e ferramentas de controle.

Ative **Mostrar também na biblioteca** para encontrar o programa na Coleção. Se preferir abrir seus favoritos pela barra superior, procure **Software** no menu ☰ e escolha **Fixar na barra superior**. Outras páginas e ações do menu também podem ser fixadas.

## Lista

Na Coleção, troque Grade ou Foco por **Lista**. Arraste as colunas para mudar a ordem e a largura. Clique no título de uma coluna para ordenar os jogos. Você pode incluir campos personalizados ou usar a duração do HowLongToBeat para escolher um jogo que dê para terminar no fim de semana.

Filtre por idioma nas buscas, nas visualizações salvas e nas categorias inteligentes. No Linux, ative o **ProtonDB** em **Configurações → Metadados** para ordenar, agrupar ou filtrar os jogos por compatibilidade.

![A Coleção em lista, com uma linha para cada jogo.](../../../assets/screenshots/collection-list.webp)

## Como agrupar, filtrar e ordenar meus jogos?

O **Foco** é uma lista com um painel de detalhes: capa, capturas de tela, descrição e uma linha do tempo das sessões de jogo. A **grade** mostra só as capas.

Nos dois modos, agrupe os jogos por:

- Status, como Jogando, Em andamento, Planejo jogar ou Finalizado
- Loja
- Gênero
- Série
- Ano de lançamento ou outro campo

Salve filtros e ordenações como **presets**, como *Jogando agora*, *Pendentes*, *Finalizados* ou *Favoritos*.

### Como organizar jogos por nota ou atividade recente?

Dê notas com meias estrelas ou use uma escala de 0 a 100. Selecione vários jogos para avaliá-los de uma vez e agrupe a Coleção por nota para encontrar seus favoritos.

**Atividade recente** usa a data em que você adicionou o jogo ou jogou pela última vez, a que for mais recente. Quando disponível, a data da compra na Epic, GOG ou itch.io conta como data de adição. Experimente a ordenação na prévia das opções de visualização.

## Como pesquisar na Coleção?

Comece a digitar em qualquer lugar da Coleção. A busca perdoa pequenos erros de digitação, e <kbd>Enter</kbd> joga ou instala o primeiro resultado.

A **paleta de comandos** (<kbd>Ctrl</kbd> <kbd>K</kbd>) abre qualquer página, executa qualquer ação e inicia qualquer jogo por parte do nome. Aperte <kbd>→</kbd> sobre um jogo para ver as ações dele, como abrir as configurações ou a pasta de instalação.

![A paleta de comandos buscando "contr", listando Control e outros jogos parecidos, com ações para jogar Control, abrir as configurações ou a pasta dele.](../../../assets/screenshots/command-palette.webp)

*Buscando "contr" na paleta de comandos.*

## Como editar vários jogos de uma vez?

1. Selecione os jogos com <kbd>Espaço</kbd>, <kbd>Shift</kbd> com as setas ou <kbd>Ctrl</kbd> <kbd>A</kbd>.
2. Aperte <kbd>F3</kbd>.
3. Mude o status, os gêneros, as séries, as empresas e mais.

<kbd>Ctrl</kbd> <kbd>Z</kbd> desfaz a mudança. Você pode renomear e unir gêneros, empresas e séries, e assim *RPG* e *Role-playing (RPG)* viram um só.

## De onde vêm as capas e os detalhes dos jogos?

Capas, fundos e logos vêm das lojas e dos metadados da Steam e do Lutris. As descrições e as datas de lançamento também. Duas chaves gratuitas e opcionais acrescentam mais:

- [SteamGridDB](https://www.steamgriddb.com) para capas da comunidade, boas para jogos de emulador e sem DRM
- [IGDB](https://www.igdb.com) para descrições, gêneros e séries

Cada jogo mostra tempos do **How Long To Beat**, notas do **ProtonDB** no Linux, **status do anti-cheat** do Are We Anti-Cheat Yet? e **conquistas** da Steam e do RetroAchievements. Adicione as chaves em **Configurações → Metadados**; [Metadados e imagens](/pt-br/docs/metadata-and-art/) mostra o passo a passo.

## Capas animadas

Ative **Configurações → Aparência → Capas animadas**. Filtre a busca do SteamGridDB por imagens animadas ou use seu próprio GIF, WebP animado, APNG ou vídeo. As capas também se movem no modo console. Se a capa ficar parada, confira se o FFmpeg está disponível.

## Campos personalizados e layout Barra

Adicione um campo como a engine do jogo ou o preço pago. Exiba o valor em Detalhes, filtre por ele ou use-o em categorias inteligentes. Atualizar os metadados preserva seus campos. Escolha **Barra** nas opções de visualização para expandir os detalhes do jogo selecionado abaixo da grade.

## Posso fazer anotações sobre um jogo?

Sim. Cada jogo tem um **diário** para anotações, como onde você parou ou o que achou de um final. Ele fica na mesma linha do tempo das suas [sessões de jogo](/pt-br/features/play-time-tracking/) e das capturas de tela que você fez.
