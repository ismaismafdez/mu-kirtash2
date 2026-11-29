---
title: "Instalación y configuración"
description: "Cómo se instalaba MU Online Global, cómo abrir dos clientes en un PC con una máquina virtual, pasar archivos a esa máquina y controlar la cuenta desde el móvil."
weight: 151
seasons: [archivo]
status: demo
reescrita: true
updated: "2026-11"
tags: [instalacion, configuracion, cliente, virtualbox, teamviewer]
stats:
  - label: Tipo
    value: "Soporte técnico"
  - label: Desbloqueo
    value: "—"
  - label: Recursos
    value: "—"
  - label: Nivel requerido
    value: "—"
related: [errores-gameguard]
---

## Resumen

Estas guías explican cómo se instalaba y se abría el cliente de **MU Online Global** en la época de Season 6 y eX700 (2010 a 2012). Hoy el proceso es distinto y los enlaces de descarga de entonces ya no funcionan, pero la idea general sigue sirviendo.

{{< nota >}}Las guías originales usaban Windows XP, Firefox y el servidor Global de Webzen. Los servidores que se citan (Valhalla, Helheim, Midgard) y los pasos con capturas de pantalla son de esa época.{{< /nota >}}

## Instalar el cliente

En aquella época, para entrar al juego hacían falta tres cosas: el cliente completo, el componente **Webzen Game Starter** y una cuenta en la web oficial.

1. Descarga el cliente completo desde la web oficial de MU y descomprímelo. El cliente tiene que **instalarse**; si solo lo copias de otro PC o lo descomprimes sin instalar, no funciona.
2. Entra en la web oficial con tu ID y contraseña y pulsa **Start Game**.
3. La primera vez te pide instalar **Webzen Game Starter**. Es obligatorio: descárgalo, ejecútalo, acepta la licencia y termina la instalación.
4. Si te pregunta dónde está el cliente, indica la carpeta donde lo instalaste.
5. Se abre el **launcher**. La primera vez puede descargar un parche; espera a que termine y pulsa **Game Start**.

### Entrar al juego

1. Inicia sesión en la web (o desde el icono de MU del escritorio, que lleva a la misma web) y pulsa **Start Game**.
2. Elige servidor. Según la fuente, Valhalla era el servidor nuevo y Helheim y Midgard los antiguos.
3. Elige subservidor. Los subservidores del 1 al 4 eran **Gold**: solo se podía entrar con membresía de pago.
4. Escribe la contraseña (el ID ya aparece) y elige personaje.

## Abrir dos MU en un mismo PC

GameGuard no deja abrir dos clientes a la vez en el mismo Windows. El truco de la fuente era usar una **máquina virtual** con **VirtualBox** (gratuito) y abrir el segundo cliente dentro de ella.

**Requisitos que recomendaba la fuente:** procesador de dos núcleos (Core 2 Duo o Athlon X2), 1 GB de RAM, 80 GB de disco y una gráfica de 512 MB (GeForce 8600 GT o Radeon HD 2600 XT). El procesador tiene que admitir virtualización y tenerla activada en la BIOS; si no, aparece el [error 114 de GameGuard]({{< relref "errores-gameguard" >}}).

### 1. Instalar VirtualBox

Descárgalo de su web oficial e instálalo con las opciones por defecto. Durante la instalación pide instalar interfaces de red y varios controladores: acepta todos.

### 2. Crear la máquina virtual

1. Abre VirtualBox y pulsa **Nueva**.
2. Pon un nombre y elige el sistema operativo y su versión (la fuente usaba Windows XP).
3. Asigna memoria. Con 1 GB de RAM en el PC, entre 256 y 512 MB para la máquina virtual. Se puede cambiar después.
4. Crea un disco virtual nuevo de **tamaño fijo**. La fuente usaba 20 GB.

### 3. Instalar Windows en la máquina virtual

1. Arranca la máquina. La primera vez, VirtualBox pregunta de dónde arrancar: elige el lector de CD con el disco de Windows o un archivo **.ISO**.
2. Sigue la instalación normal de Windows: crea la partición en el disco virtual, formatéala en NTFS e introduce la clave del sistema y los datos del equipo.
3. Como grupo de trabajo, usa el mismo que el de tu PC principal; así luego es más fácil compartir archivos.

### 4. Guest Additions y aceleración 3D

Sin esto, MU no funciona bien dentro de la máquina virtual.

1. Con la máquina encendida, ve a **Dispositivos → Instalar Guest Additions** e instálalo marcando el soporte de **Direct3D**. Reinicia al acabar.
2. Con la máquina **apagada**, abre su **Configuración → Pantalla**:
   - Sube la memoria de vídeo de los 16 MB por defecto a 64 o 128 MB, según la memoria de tu gráfica (la fuente asignaba 128 MB con una tarjeta de 512 MB).
   - Activa la **aceleración 3D** y la **aceleración 2D**. Son obligatorias para jugar.

## Pasar el cliente a la máquina virtual

La forma más sencilla es compartir una carpeta del PC principal por la red local.

1. **Averigua la IP del PC principal:** abre una consola (`cmd`), escribe `ipconfig` y apunta la **dirección IP** de la conexión de área local.
2. **Comparte la carpeta:** en el PC principal, clic derecho sobre la carpeta con el instalador de MU, **Compartir** y activa **Compartir esta carpeta en la red**.
3. **Cópiala desde la máquina virtual:** abre **Ejecutar** y escribe `\\` seguido de la IP del PC principal, por ejemplo `\\192.168.1.9`. Verás la carpeta compartida; cópiala al disco de la máquina virtual e instala MU desde ahí.

## Ver tu cuenta desde el móvil

Para vigilar el personaje cuando no estás delante del PC, la fuente proponía **TeamViewer**, un programa de control remoto:

1. Instálalo en el PC (uso privado, no comercial). Al terminar te da un **ID** y una **contraseña**.
2. Instala la app de TeamViewer en el iPhone, iPad o Android.
3. Abre la app, escribe el ID y la contraseña del PC y verás su pantalla en el móvil.

Para Android, un lector recomendaba como alternativa una app llamada PhoneMyPC.

{{< nota >}}La sección de cibercafés de la fuente era solo un registro de locales para buscar uno cercano; no tenía contenido sobre el juego y no se incluye.{{< /nota >}}

## Fuentes

- [Guía Mu Online · Como Instalar Mu Online Global](https://www.guiamuonline.com/como-instalar-mu-online-global)
- [Guía Mu Online · Abrir 2 Mu en una sola PC](https://www.guiamuonline.com/abrir-2-mu-en-una-sola-pc)
- [Guía Mu Online · Transferir y compartir archivos a máquina virtual](https://www.guiamuonline.com/transferir-y-compartir-archivos-de-maquina-principal-a-maquina-virtual)
- [Guía Mu Online · Ver Mu Online en iPhone y iPad](https://www.guiamuonline.com/ver-mu-online-en-iphone-y-ipad)
- [Guía Mu Online · Ciber cafés: introducción](https://www.guiamuonline.com/component/content/article/59-ciber-cafes/329-introduccion)
