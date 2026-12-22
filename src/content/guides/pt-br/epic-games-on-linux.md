---
title: "Epic Games no Linux: como jogar sem o launcher oficial"
description: "Jogue os jogos da Epic no Linux sem o launcher oficial: faça login, resgate os grátis da semana, instale com o Proton e veja o anti-cheat antes."
eyebrow: Guia para Linux
headline: "Como jogar Epic Games no Linux"
lead: "A Epic não faz launcher para Linux. O Heronite faz login na Epic e roda seus jogos pelo Proton, sem configurar o Wine."
navLabel: Epic Games no Linux
summary: "Faça login na Epic pelo Heronite, instale seus jogos pelo Proton e confira o suporte a anti-cheat antes de baixar."
order: 1
hero: ../../../assets/screenshots/collection.webp
heroAlt: "A Coleção do Heronite com ELDEN RING aberto: o botão Jogar e, abaixo dele, uma caixa No Linux com a nota Gold do ProtonDB e o status do anti-cheat EAC ok."
og: /og/epic-games-on-linux.jpg
updated: 2026-12-22
highlights:
  - title: "Login uma vez só"
    text: "Sua biblioteca inteira da Epic aparece depois de um login."
  - title: "Já está no disco?"
    text: "Importe os arquivos que você já tem em vez de baixar o jogo de novo."
  - title: "Proton por padrão"
    text: "O Heronite escolhe uma versão do Proton, e você troca em cada jogo."
  - title: "Confira antes de instalar"
    text: "Cada jogo mostra a nota do ProtonDB e o status do anti-cheat."
faq:
  - q: "Existe o Epic Games Launcher para Linux?"
    a: "Não. O Heronite usa o [legendary](https://github.com/derrod/legendary) para fazer login, instalar, atualizar e abrir seus jogos. Ele é uma ferramenta de código aberto, não oficial, para a Epic."
  - q: "Dá para jogar Fortnite no Linux?"
    a: "Não. A Epic não ativou o suporte a Linux no anti-cheat do Fortnite."
  - q: "O Heronite sincroniza os saves na nuvem da Epic?"
    a: "Sim, em beta. Abra **Configurações do jogo → Saves na nuvem** e clique em **Sincronizar**. Faça backup dos seus saves antes da primeira sincronização."
  - q: "Preciso instalar o Wine ou o Proton antes?"
    a: "Não. O Heronite baixa uma versão do Proton quando precisa. Você só precisa de um driver Vulkan funcionando. Veja [Wine e Proton](/docs/wine-and-proton/)."
  - q: "É seguro fazer login na Epic pelo Heronite?"
    a: "Sim. Sua senha vai só para a página de login da própria Epic, e o Heronite guarda o login no seu PC. Veja o [FAQ](/docs/faq/)."
related:
  - /guides/install-ge-proton/
  - /guides/gog-on-linux/
  - /features/stores/
---

## O que você precisa

- Um PC com Linux de 64 bits e um driver Vulkan funcionando. Rode `vulkaninfo --summary` para ver se ele lista sua GPU. Jogos antigos de 32 bits também precisam do driver Vulkan de 32 bits.
- Uma conta da Epic Games.
- Espaço livre em disco. Os jogos são instalados em `~/Games/Heronite` por padrão.

## Instale o Heronite

Baixe o AppImage na [página de download](/pt-br/download/):

```bash
chmod +x Heronite-x86_64.AppImage
./Heronite-x86_64.AppImage
```

Os pacotes para outras distribuições estão no [guia de instalação](/pt-br/docs/installation/). No Steam Deck, siga o [guia do Steam Deck](/pt-br/guides/steam-deck/).

## Faça login na Epic Games

1. Abra **Lojas** (<kbd>Ctrl</kbd> <kbd>4</kbd>).
2. Escolha **Epic Games**.
3. Clique em **Entrar**.
4. Faça login na página da Epic, na janela que abrir.

Sua biblioteca inteira da Epic aparece no Heronite, instalada ou não. Se a janela de login não abrir, use **Ou entre pelo navegador** na mesma página e cole o código que o navegador mostrar. Mais detalhes em [Solução de problemas](/pt-br/docs/troubleshooting/#o-login-ou-o-download-de-uma-loja-falha).

## Resgate os jogos grátis da semana

O Heronite não resgata os jogos grátis da Epic, então faça isso no site dela:

1. Abra a página da loja da Epic no navegador e faça login com a mesma conta.
2. Resgate o jogo grátis.
3. No Heronite, abra **Lojas → Epic Games** e clique em **Atualizar biblioteca**.

O jogo aparece na sua biblioteca. Se ele não aparecer, confira se usou a mesma conta da Epic e atualize de novo.

## Instale e jogue um jogo da Epic

1. Veja a linha **No Linux** nos detalhes do jogo. Ela mostra a nota no [ProtonDB](https://www.protondb.com) e o status do anti-cheat. Um jogo Gold ou Platinum costuma rodar sem trabalho nenhum.
2. Selecione o jogo e aperte <kbd>Enter</kbd>, ou escolha **Instalar pela Epic Games**.
3. Confira a pasta em **Selecionar local de instalação**.
4. Clique em **Instalar**. O download aparece na página Downloads (<kbd>Ctrl</kbd> <kbd>2</kbd>).
5. Quando terminar, selecione o jogo e aperte <kbd>Enter</kbd> para jogar.

Cada jogo ganha seu próprio prefixo Wine (uma pasta que funciona como um Windows só daquele jogo). Se os arquivos do jogo já estão no disco, escolha **Importar jogo** e selecione a pasta.

Depois de testar o jogo, você pode [adicionar o jogo da Epic à biblioteca da Steam](/pt-br/guides/add-non-steam-games/). O atalho usa a configuração que funcionou no Heronite.

## Troque a versão do Proton

Se um jogo não abrir ou rodar mal, vá em **Configurações do jogo → Compatibilidade** e escolha outra versão em **Versão**. A linha do ProtonDB ali costuma dizer qual é a melhor. Para escolher antes de instalar, abra **Mostrar configurações do Wine** na janela de instalação e defina a **Versão do Wine**.

![As Configurações do jogo do Heronite para Control, um jogo da Epic, na aba Compatibilidade: a versão do Proton GE-Proton-latest, a nota Platinum no ProtonDB, o prefixo Wine e os botões Winecfg e Winetricks.](../../../assets/screenshots/game-settings.webp)

O GE-Proton e o Proton-CachyOS costumam ter correções antes das outras versões. O [guia do GE-Proton](/pt-br/guides/install-ge-proton/) mostra como instalar.

## Quais jogos da Epic o anti-cheat bloqueia?

O anti-cheat é o principal motivo de um jogo online da Epic não rodar no Linux. Jogos single-player raramente têm esse problema.

- Alguns jogos com Easy Anti-Cheat ou BattlEye funcionam. Ligue o runtime certo em **Runtimes de anti-cheat**, em **Configurações do jogo → Compatibilidade**, e o Heronite baixa antes da próxima abertura.
- Jogos cujo desenvolvedor não permite o Linux, como o Fortnite, não rodam.

O [Are We Anti-Cheat Yet?](https://areweanticheatyet.com) acompanha o status de cada jogo. A documentação explica o [anti-cheat](/pt-br/docs/wine-and-proton/#anti-cheat) com mais detalhes.

## Um jogo da Epic não abre no Linux

Leia o log de inicialização dele em **Configurações → Logs**. A [Solução de problemas](/pt-br/docs/troubleshooting/#um-jogo-não-abre-linux) cobre DLLs faltando, DirectX 12 e erros do Vulkan.
