---
title: "Errtel: opciones por rango y nivel"
description: "Las fórmulas de daño, defensa, precisión y evasión elemental de cada clase y las opciones de los cinco Errtel (Anger, Blessing, Integrity, Divinity y Gale) por rango, con su valor de +0 a +10."
weight: 84
seasons: [archivo]
status: demo
reescrita: true
updated: "2026-11"
tags: [errtel, elementos, pentagram, anger, blessing, integrity, divinity, gale]
stats:
  - label: Tipo
    value: "Sistema elemental"
  - label: Desbloqueo
    value: "eX700"
  - label: Recursos
    value: "Errtel"
  - label: Nivel requerido
    value: "—"
related: [errtel-rangos, todo-sobre-los-pentagram, pentagram, sistema-de-atributo]
---

## Resumen

Los **Errtel** se engarzan en el Pentagram y le añaden opciones. Hay cinco: **Anger** (ataque), **Blessing** (defensa), **Integrity** (precisión y daño), **Divinity** (evasión y absorción) y **Gale** (stats y efectos). Cada Errtel tiene hasta 5 rangos, y cada opción sube con el nivel del Errtel, de +0 a +10. La guía de rangos es {{< guia "errtel-rangos" >}}.

## Fórmulas por clase

### Daño elemental

| Clase | Mínimo | Máximo |
|---|---|---|
| Blade Master | Pentagram + Fuerza / 6 | Pentagram + Fuerza / 4 |
| Grand Master | Pentagram + Energía / 9 | Pentagram + Energía / 6 |
| High Elf | Pentagram + Agilidad / 8 + Fuerza / 14 | Pentagram + Agilidad / 4 + Fuerza / 8 |
| Duel Master | Pentagram + Fuerza / 10 + Energía / 14 | Pentagram + Fuerza / 6 + Energía / 8 |
| Lord Emperor | Pentagram + Fuerza / 10 + Energía / 14 | Pentagram + Fuerza / 6 + Energía / 10 |
| Dimension Summoner | Pentagram + Energía / 10 | Pentagram + Energía / 6 |
| Fist Master | Pentagram + Fuerza / 10 + Vitalidad / 20 | Pentagram + Fuerza / 6 + Vitalidad / 15 |
| Grow Lancer | Pentagram + Agilidad / 5 | Pentagram + Agilidad / 3 |

### Defensa elemental

Defensa del Pentagram + Agilidad dividida entre: 3 (Blade Master y Dimension Summoner), 5 (Grand Master y Duel Master), 7 (Lord Emperor), 8 (Fist Master y Grow Lancer) o 10 (High Elf).

### Precisión elemental (Attack Rate)

| Clase | PvP | PvM |
|---|---|---|
| Blade Master | Nivel × 3 + Agilidad × 4,5 | Nivel × 5 + Agilidad × 1,5 + Fuerza / 4 |
| Grand Master | Nivel × 3 + Agilidad × 4 | Nivel × 5 + Agilidad × 1,5 + Fuerza / 4 |
| High Elf | Nivel × 3 + Agilidad × 0,6 | Nivel × 5 + Agilidad × 1,5 + Fuerza / 4 |
| Duel Master | Nivel × 3 + Agilidad × 3,5 | Nivel × 5 + Agilidad × 1,5 + Fuerza / 4 |
| Lord Emperor | Nivel × 3 + Agilidad × 4 | Nivel × 5 + Agilidad × 2,5 + Fuerza / 6 + Comando / 10 |
| Dimension Summoner | Nivel × 3 + Agilidad × 3,5 | Nivel × 5 + Agilidad × 1,5 + Fuerza / 4 |
| Fist Master | Nivel × 3 + Agilidad × 3,5 + Energía / 5 | Nivel × 3 + Agilidad × 1,25 + Fuerza / 6 |

### Evasión elemental (Defense Rate)

| Clase | PvP | PvM |
|---|---|---|
| Blade Master | Nivel × 2 + Agilidad × 0,5 | Agilidad / 3 |
| Grand Master | Nivel × 2 + Agilidad × 0,25 | Agilidad / 3 |
| High Elf | Nivel × 2 + Agilidad × 0,1 | Agilidad / 4 |
| Duel Master | Nivel × 2 + Agilidad × 0,25 | Agilidad / 3 |
| Lord Emperor | Nivel × 2 + Agilidad × 0,5 | Agilidad / 7 |
| Dimension Summoner | Nivel × 2 + Agilidad × 0,5 | Agilidad / 4 |
| Fist Master | Nivel × 2 + Agilidad × 0,113 | Agilidad / 10 |

{{< nota >}}El autor de la fuente no pudo comprobar la fórmula de daño de la Elf. La fuente no da fórmulas de precisión ni de evasión para el Grow Lancer.{{< /nota >}}

## Errtel Anger (ataque)

| Rango | Opción | Valor de +0 a +10 |
|---|---|---|
| 1 | Daño elemental | 30 · 33 · 38 · 45 · 54 · 65 · 78 · 93 · 113 · 138 · 168 |
| 2 | Daño contra un elemento (Fire, Water, Wind, Earth o Darkness) | 5 · 6 · 7 · 8 · 9 · 10 · 12 · 14 · 16 · 18 · 20 % |
| 3 | Daño elemental en PvM o en PvP | 30 · 35 · 43 · 54 · 66 · 80 · 97 · 117 · 142 · 172 · 207 |
| 4 | Daño elemental cuerpo a cuerpo o a distancia en PvP | 30 · 35 · 43 · 54 · 66 · 80 · 97 · 117 · 142 · 172 · 207 |
| 5 | Probabilidad de crítico elemental en PvP o en PvM | 5 · 6 · 7 · 8 · 9 · 10 · 12 · 14 · 16 · 18 · 20 % |

## Errtel Blessing (defensa)

| Rango | Opción | Valor de +0 a +10 |
|---|---|---|
| 1 | Defensa elemental | 10 · 13 · 17 · 22 · 28 · 35 · 43 · 52 · 62 · 73 · 85 |
| 2 | Defensa contra un elemento | 5 · 6 · 7 · 8 · 9 · 10 · 12 · 14 · 16 · 18 · 20 % |
| 3 | Defensa elemental en PvP o en PvM | 10 · 13 · 17 · 22 · 28 · 35 · 43 · 52 · 62 · 73 · 85 |
| 4 | Defensa elemental contra cuerpo a cuerpo o a distancia en PvP | 10 · 13 · 17 · 22 · 28 · 35 · 43 · 52 · 62 · 73 · 85 |
| 5 | Reducción del daño elemental recibido en PvP o en PvM | −5 · −6 · −7 · −8 · −9 · −10 · −12 · −14 · −16 · −18 · −20 % |

## Errtel Integrity (precisión y daño)

| Rango | Opción | Valor de +0 a +10 |
|---|---|---|
| 1 | Precisión elemental (menos fallos) | 5 · 6 · 7 · 8 · 9 · 10 · 12 · 14 · 16 · 18 · 20 % |
| 2 | Daño contra un elemento | 5 · 6 · 7 · 8 · 9 · 10 · 12 · 14 · 16 · 18 · 20 % |
| 3 | Daño elemental en PvM o en PvP | 30 · 35 · 43 · 54 · 66 · 80 · 97 · 117 · 142 · 172 · 207 |
| 4 | Daño elemental cuerpo a cuerpo o a distancia en PvP | 30 · 35 · 43 · 54 · 66 · 80 · 97 · 117 · 142 · 172 · 207 |
| 5 | Daño elemental en PvP o en PvM (%) | 5 · 7 · 9 · 11 · 13 · 15 · 18 · 21 · 24 · 27 · 30 % |

## Errtel Divinity (evasión y absorción)

| Rango | Opción | Valor de +0 a +10 |
|---|---|---|
| 1 | Evasión elemental (más fallos del rival) | 5 · 6 · 7 · 8 · 9 · 10 · 12 · 14 · 16 · 18 · 20 % |
| 2 | Defensa contra un elemento | 5 · 6 · 7 · 8 · 9 · 10 · 12 · 14 · 16 · 18 · 20 % |
| 3 | Defensa elemental en PvP o en PvM | 10 · 13 · 17 · 22 · 28 · 35 · 43 · 52 · 62 · 73 · 85 |
| 4 | Defensa elemental contra cuerpo a cuerpo o a distancia en PvP | 10 · 13 · 17 · 22 · 28 · 35 · 43 · 52 · 62 · 73 · 85 |
| 5 | Absorción del daño elemental en PvP o en PvM | 5 · 7 · 9 · 11 · 13 · 15 · 18 · 21 · 24 · 27 · 30 % |

## Errtel Gale (stats y efectos)

| Rango | Opción | Valor de +0 a +10 |
|---|---|---|
| 1 | Probabilidad de Confusion (reduce la velocidad de movimiento del rival) | 1 · 2 · 3 · 4 · 5 · 6 · 7 · 8 · 10 · 12 · 15 % |
| 2 | Fuerza, Agilidad, Energía o Stamina | 10 · 15 · 20 · 25 · 30 · 35 · 40 · 45 · 50 · 55 · 60 |
| 3 | HP, maná o AG máximos | 20 · 25 · 30 · 35 · 40 · 50 · 60 · 70 · 80 · 90 · 100 |
| 3 | SD máximo | 500 · 550 · 600 · 650 · 700 · 750 · 800 · 850 · 900 · 950 · 1.000 |
| 4 | Probabilidad de daño excellent elemental en PvP | 5 · 6 · 7 · 8 · 9 · 10 · 12 · 14 · 16 · 18 · 20 % |
| 4 | Probabilidad de daño excellent elemental en PvM | 1 · 2 · 3 · 4 · 5 · 6 · 7 · 8 · 10 · 12 · 15 % |
| 5 | Probabilidad de efecto elemental extra | 5 · 6 · 7 · 8 · 9 · 10 · 12 · 14 · 16 · 18 · 20 % |

El efecto extra del rango 5 depende del elemento y dura 2 minutos:

| Elemento | Efecto | Qué hace |
|---|---|---|
| Water | Frost | Reduce el maná total a la mitad |
| Fire | Fire | Reduce el SD total a la mitad |
| Earth | Tornado | Reduce la velocidad de ataque a la mitad |
| Wind | Bind | Reduce el HP total a la mitad |
| Darkness | Darkness | Aturde al enemigo |

## Fuentes

- [Guía Mu Online · Todo Sobre el Sistema de Elementos](https://www.guiamuonline.com/todo-sobre-el-sistema-de-elementos)
