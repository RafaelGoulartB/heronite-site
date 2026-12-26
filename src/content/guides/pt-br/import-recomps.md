---
title: "Importar jogos do RecompLauncher e Quiver | Heronite"
description: "Traga recomps do RecompLauncher ou Quiver Launcher para o Heronite sem reinstalar. Veja onde ficam seus saves, como importar as horas e quem atualiza cada jogo."
eyebrow: "RecompLauncher + Quiver"
headline: "Como importar jogos do *RecompLauncher e Quiver*"
lead: "Se o jogo já está instalado neste PC, o Heronite pode abri-lo na pasta que você usa hoje. Seus arquivos e saves ficam no lugar. Você decide quando passar as atualizações para o Heronite."
navLabel: "Importar do RecompLauncher e Quiver"
summary: "Traga instalações existentes e o tempo de jogo para a Coleção sem mover pastas."
order: 8.5
hero: "../../../assets/screenshots/import-recomps-pt-br.webp"
heroAlt: "Paleta de comandos do Heronite com Importar recomps selecionado para jogos do RecompLauncher ou Quiver Launcher."
og: "/og/import-recomps.jpg"
related: ["/features/recomp-launcher/", "/features/play-time-tracking/", "/features/game-library/"]
updated: 2026-12-26
---

## Como trazer os jogos para a Coleção

1. No computador onde você joga, [abra o Heronite](/pt-br/download/) e pressione <kbd>Ctrl</kbd> <kbd>K</kbd>. Digite **Importar recomps** e pressione <kbd>Enter</kbd>.
2. Confira a lista de instalações encontradas. Desmarque os jogos que você quer deixar de fora.
3. Confira a quantidade selecionada e clique em **Importar**. Abra um dos jogos na **Coleção** para verificar se ele encontra o seu save.

Se você ainda não instalou o port, use [Explorar recomps](/pt-br/features/recomp-launcher/) para procurar nos dois catálogos.

## O que acontece com as horas jogadas?

| Origem | O que o Heronite pode importar |
|---|---|
| RecompLauncher | Tempo total, última vez que você jogou e sessões individuais registradas |
| Quiver Launcher | Tempo total e última vez que você jogou, sem recriar sessões individuais |

O Heronite usa os registros disponíveis na biblioteca local. Por isso, o total de horas de um jogo do Quiver pode ser maior que a soma das sessões na [linha do tempo](/pt-br/features/play-time-tracking/).

## Qual launcher deve atualizar o jogo?

Depois da importação, você pode continuar atualizando pelo launcher de origem. O Heronite acompanha as mudanças. **Na primeira atualização desse jogo pelo Heronite, ele assume o gerenciamento da pasta.** A partir daí, use o Heronite para atualizar esse título. A escolha vale para cada jogo.

Importar não cria uma cópia de segurança. Mantenha a pasta original e [faça backup dos saves](/pt-br/features/saves-and-backups/) antes de excluir arquivos ou remover uma instalação.

## Por que aparece “Nada para importar”?

- Confirme que o jogo está instalado neste PC. Um item que aparece só no catálogo não basta.
- Abra o jogo pelo launcher original. Se a pasta mudou de lugar, confira o caminho do executável.
- Procure na Coleção. O Heronite evita duplicar jogos que já abrem pelo mesmo executável.
- No Quiver, instalações feitas por um instalador do Windows ou ainda em configuração podem ficar de fora. Se o programa já funciona, você pode [adicionar o executável manualmente](/pt-br/features/game-library/). Esse caminho não importa o histórico do outro launcher.
- Se você adicionou um repositório do GitHub diretamente no Quiver, o Heronite só reconhece o projeto quando ele aparece em pelo menos um dos dois catálogos.
