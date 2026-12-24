---
title: "Como mostrar FPS e temperatura com o MangoHud no Linux"
navLabel: "MangoHud"
description: "Configure o MangoHud no Heronite, veja FPS e temperaturas de CPU e GPU durante o jogo e ative o painel na Steam nativa ou via Flatpak."
section: Guides
order: 8
updated: 2026-12-24
---

O MangoHud mostra dados de desempenho sobre o jogo. No Heronite, você pode ajustar o painel sobre a arte de um jogo antes de abrir a partida.

## Instalar o MangoHud

Abra **Configurações → MangoHud**. Se o MangoHud estiver faltando, o Heronite oferece a instalação pelo gerenciador de pacotes da sua distribuição ou mostra o comando para executar no terminal.

Se você usa a **Steam via Flatpak**, instale também a extensão abaixo. A Steam roda em um ambiente isolado e precisa da extensão mesmo que o MangoHud já esteja instalado no sistema.

```sh
flatpak install flathub org.freedesktop.Platform.VulkanLayer.MangoHud
```

## Escolher o que aparece no jogo

Comece com uma predefinição e marque os quadros por segundo (FPS). Para investigar travamentos curtos, mostre também o tempo de cada quadro. Você pode acompanhar o uso e a temperatura da CPU e da GPU, mudar as cores, ajustar a posição do painel e escolher atalhos.

## Ativar o MangoHud na Steam

A [Steam](/pt-br/docs/stores-and-launchers/) usa opções de inicialização próprias. Depois de instalar o MangoHud no ambiente da Steam, abra **Padrões dos jogos → Desempenho → MangoHud** e ative **Também nos jogos da Steam**. Isso aplica a configuração a todos os jogos da Steam sem duplicar o MangoHud onde ele já estava configurado.

Se um jogo parar de abrir, desative a mesma opção e confira se o MangoHud está instalado na versão da Steam que inicia o jogo.
