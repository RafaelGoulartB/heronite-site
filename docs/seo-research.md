# Como chegar a quem ainda não conhece o Heronite

Pesquisa de 22 de dezembro de 2026 · Brasil, Estados Unidos e Espanha

A primeira aposta é ajudar quem já tem jogos em outra loja. Uma pessoa que procura como abrir um jogo da Epic pela Steam pode seguir o guia sem ter de conhecer o Heronite. Para quem já usa Heroic ou Lutris, o interesse está em manter uma instalação que funciona e reunir as bibliotecas.

## Como foram escolhidos os assuntos

O recorte do Search Console fornecido pelo projeto mostra buscas pela marca e algumas impressões para Battle.net no Linux, Ludusavi e alternativas ao Lutris. A imagem não mostra o período nem todas as consultas. Por isso, não permite calcular a participação da marca no tráfego total.

Consultei as sugestões públicas do Google para 52 combinações de consulta inicial e localidade. O [registro da coleta](seo-suggestions.csv) conserva a ordem recebida em cada consulta, inclusive respostas vazias e termos descartados. Para repetir uma coleta, altere os parâmetros de idioma, país e consulta [neste exemplo em português](https://suggestqueries.google.com/complete/search?client=firefox&hl=pt&gl=br&q=lutris+ou). A localização do servidor também pode influenciar a resposta. [Como o Google gera as previsões](https://support.google.com/websearch/answer/7368877?hl=pt-BR).

Cruzei essas pistas com páginas encontradas na busca pública e perguntas de usuários. Os resultados variam por idioma, local e data. As prioridades abaixo refletem a utilidade para o público do app e as lacunas do site. A coleta não mede volume mensal, dificuldade de ranqueamento nem posição no Google.

## Oportunidades e concorrência

| Busca observada | O que o visitante já encontra | O que foi feito no Heronite |
| --- | --- | --- |
| `battle net download linux` no Search Console e `como instalar battle net no linux` nas sugestões | [Dad with a Deck](https://dadwithadeck.com/2025/06/19/installing-battle-net-on-steam-deck-guide/) e [DeckGuy](https://www.deckguy.eu/how-to-install-battle-net-launcher-on-steam-deck/) têm tutoriais para o portátil. | O [guia da Battle.net](../src/content/guides/pt-br/battle-net-on-linux.md) explica o instalador de Windows, o reaproveitamento do prefixo Wine e o primeiro teste no Modo Desktop. |
| `lutris ou heroic`, `heroic vs lutris`, `que es mejor lutris o heroic` | A pergunta aparece no [Diolinux](https://plus.diolinux.com.br/t/heroic-ou-lutris/66215) e em [comparações em inglês](https://gamingpcguru.com/heroic-vs-lutris/). | [Nova comparação](../src/content/compare/pt-br/heroic-vs-lutris.md) por loja, edição e instalador. Explica quando escolher cada concorrente e como continuar usando os dois. |
| `como adicionar jogos da epic na steam`, `add epic games to steam library` | A [Valve](https://help.steampowered.com/en/faqs/view/4B8B-9697-2338-40EC) explica o atalho manual. Há dúvidas específicas no [fórum do Steam Deck](https://steamcommunity.com/app/1675200/discussions/0/4517757463775423585/). | [Novo guia](../src/content/guides/pt-br/add-non-steam-games.md) com o caminho pela Steam e pelo Heronite, configuração do Wine, atalhos quebrados e limites da licença. |
| `epic games steam deck cloud saves` | [Usuários do Steam Deck](https://www.reddit.com/r/SteamDeck/comments/192ib2n/) relatam problemas ao iniciar o jogo por atalho. | No [guia do Steam Deck](../src/content/guides/pt-br/steam-deck.md), o leitor encontra a diferença entre o atalho e a nuvem da loja, a ordem da sincronização e o cuidado com conflitos. |
| `playnite linux alternative` e `lutris alternative linux` | [AlternativeTo](https://alternativeto.net/software/playnite/?platform=linux) lista alternativas. O [Shelf](https://protagonistlabs.app/shelf/playnite-linux/) também disputa a busca por Playnite no Linux. | Mantive as páginas existentes. A [comparação com Playnite](../src/content/compare/pt-br/playnite.md) explica o que precisa ser importado ainda no Windows e o que testar no Linux. |
| `track playtime on non steam games` | [Jogadores de PC](https://www.reddit.com/r/playnite/comments/syokkl/) perguntam como reunir o tempo de Steam e emuladores. | [Tempo de jogo](../src/content/features/pt-br/play-time-tracking.md) mostra como registrar uma sessão e esclarece o que aparece no perfil da Steam. |
| `ludusavi` e `ludusavi steam deck` | O [projeto Ludusavi](https://github.com/mtkennerly/ludusavi) oferece o próprio programa e documentação. | [Saves e backups](../src/content/features/pt-br/saves-and-backups.md) ensina a conferir a última cópia antes de trocar de PC e a distinguir os arquivos de progresso do histórico da Coleção. |
| `all in one game launcher linux`, `linux game launcher with controller support` | Buscas amplas trazem catálogos como a [wiki do Ubuntu](https://wiki.ubuntu.com/Game_launchers) e outros launchers como [Killer Feature](https://killerfeature.tech/en/). | As páginas de [biblioteca](../src/content/features/pt-br/game-library.md) e [modo console](../src/content/features/pt-br/console-mode.md) mostram como aproveitar jogos instalados e testar o controle na TV. |

Os dois temas novos ganharam páginas em três idiomas. Nos outros casos, as respostas foram incorporadas às páginas que já tratavam do assunto. Ficam de fora buscas ambíguas como “organizar jogos”, que também sugere jogos de tabuleiro, e consultas sobre backup de consoles sem relação com o app.

## Como verificar o efeito após publicar

1. Registre a data da publicação e confira no Search Console a indexação dos novos caminhos em cada idioma. O sitemap publicado antes da mudança é a referência para detectar URLs removidas.
2. Compare os 28 dias completos anteriores à publicação com 28 dias completos após a indexação. Separe países, idiomas das páginas e dispositivos. Para páginas novas, acompanhe também os 28 dias seguintes para ter uma segunda janela comparável.
3. No relatório de desempenho, filtre consultas que **não correspondem** à expressão regular `heronit|heronight`. Revise variações da marca e acompanhe o grupo que **corresponde** à mesma expressão separadamente. As consultas anonimizadas ficam fora dessa análise.
4. Observe impressões, cliques, taxa de cliques e posição média por consulta e URL. Compare a página inicial e a de download para buscas pela marca. Para as outras buscas, verifique se a página que recebe impressões resolve a tarefa pesquisada.
5. Se as impressões subirem e os cliques ficarem estáveis, examine a posição e o título exibido por consulta. Se duas URLs alternarem para a mesma pergunta, revise qual delas responde melhor e direcione os links internos para ela. Cliques de busca não medem downloads.

Para prevenção, cada build verifica títulos e descrições únicos por idioma, URLs canônicas, versões alternativas, imagens de compartilhamento e caminhos de links desde cada página inicial. Use `npm run check:seo -- caminho/do/sitemap-0.xml` com a cópia do sitemap anterior para verificar também a preservação das URLs.
