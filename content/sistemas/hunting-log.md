---
title: Hunting Log
description: "Registro de caza del MU Helper: qué guarda, en qué mapas funciona, cómo se abre con la tecla Fin y cómo ver el de otros jugadores."
weight: 41
seasons: [s22, s21, s20]
status: demo
reescrita: true
updated: "2026-11"
tags: [hunting log, registro de caza, mu helper, caza automática, estadísticas]
stats:
  - label: Tecla
    value: Fin (End)
  - label: Historial
    value: 60 días
  - label: Requisito
    value: Cazar con MU Helper
related: [mu-asistente-bot]
---

## Resumen

El **Hunting Log** es una ventana que guarda los resultados de caza del personaje. Solo registra lo que cazas con el **MU Helper** en modo automático, y lo hace sin que tengas que activar nada.

- Guarda un registro por día y muestra los últimos **60 días**. Al llegar al día 61 se borra el más antiguo.
- Se abre con el icono de la esquina superior izquierda de la pantalla o con la tecla **Fin** (End).

## Mapas con registro

Lorencia, Noria, Elbeland, Devias, Dungeon, Atlans, Lost Tower, Tarkan, Aida, Icarus, Kanturu Ruins, Kanturu Remains, Karutan, La Cleon, Swamp of Peace, Vulcanus, Land of Trials, Crywolf, Barracks of Balgass, Kalima 1 a 7, Ubaid, Alkmar, Debenter, Mt. Uruk, Nars y Ferea.

## La ventana

- **Mapa:** se elige en el menú, y cada mapa tiene su propio registro.
- **Tabla o gráfica:** una pestaña cambia entre los dos formatos.
  - En la tabla, la fila azul de arriba es la de hoy y se actualiza en tiempo real. Las de debajo son días anteriores. Se ordena pulsando el nombre de cada columna.
  - La gráfica es de líneas, con el valor en vertical y la fecha en horizontal. Al pulsar un punto aparece el detalle, y con los botones de abajo se cambia el dato que se muestra.
- **Acumulado o por segundo:** cambia cómo se muestran los valores.
- **Hacer público:** permite que otros jugadores vean tu registro.

### Ventana reducida

La ventana grande se reduce con su botón de minimizar, con el icono o con la tecla **Fin**, y se vuelve a ampliar con el botón de maximizar.

La ventana reducida muestra el **registro instantáneo**, que va desde que arranca el MU Helper hasta que se para. Al volver a arrancarlo, empieza de cero.

### Cambio de la Season 22

Desde la Season 22 EP1 (19 de octubre de 2026) la experiencia aparece separada en **base** (la normal de cazar, al 100 %) y **adicional** (la que suman objetos, eventos y mejoras). El total se llama *Total de puntos de experiencia obtenidos*, y en el registro instantáneo la *Experiencia obtenida por segundo* es la suma de las dos. Solo cambia cómo se muestra: la experiencia ganada es la misma, aunque por el redondeo las cifras por segundo pueden variar en las unidades. Ver {{< relref "actualizacion-season-22" >}}.

## Ver el registro de otro jugador

1. El otro jugador tiene que haber marcado la casilla para hacer público su registro.
2. Pulsa **Alt + clic derecho** sobre su personaje y elige «View Hunting Log».

Si no lo ha hecho público, la opción aparece desactivada.

## Fuentes

- [Webzen · Hunting Log](https://muonline.webzen.com/en/gameinfo/guide/detail/41)
