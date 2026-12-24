---
title: "Cómo ver los FPS y la temperatura con MangoHud en Linux"
navLabel: "MangoHud"
description: "Configura MangoHud en Heronite, consulta los FPS y la temperatura de la CPU y la GPU al jugar y activa el panel en Steam nativo o instalado mediante Flatpak."
section: Guides
order: 8
updated: 2026-12-24
---

MangoHud muestra datos de rendimiento sobre el juego. En Heronite puedes previsualizar el panel sobre la imagen de un juego antes de iniciarlo.

## Instalar MangoHud

Abre **Ajustes → MangoHud**. Si falta MangoHud, Heronite te ofrece instalarlo con el gestor de paquetes de tu distribución o te muestra el comando que debes ejecutar en la terminal.

Si usas **Steam mediante Flatpak**, instala también la siguiente extensión. Steam se ejecuta en un entorno aislado y necesita la extensión aunque ya tengas MangoHud en el sistema.

```sh
flatpak install flathub org.freedesktop.Platform.VulkanLayer.MangoHud
```

## Elegir qué mostrar durante la partida

Empieza con un ajuste preestablecido y selecciona los fotogramas por segundo (FPS). Si notas tirones, añade el tiempo de cada fotograma. También puedes consultar el uso y la temperatura de la CPU y la GPU, cambiar los colores, mover el panel y elegir atajos de teclado.

## Activar MangoHud en Steam

[Steam](/es/docs/stores-and-launchers/) usa sus propias opciones de lanzamiento. Una vez instalado MangoHud en el entorno de Steam, abre **Valores por defecto → Rendimiento → MangoHud** y activa **También en los juegos de Steam**. Esto aplica el ajuste a todos tus juegos de Steam sin duplicar MangoHud en los que ya lo usan.

Si un juego deja de abrirse, desactiva la misma opción y comprueba que MangoHud esté instalado para el cliente de Steam que inicia el juego.
