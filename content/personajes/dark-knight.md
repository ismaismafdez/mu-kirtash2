---
title: Dark Knight
description: "Guerrero cuerpo a cuerpo con mucha vida y daño físico. Evoluciona hasta Ignition Knight."
weight: 1
<<<<<<< HEAD
seasons: [s22, s21, s20]
status: demo
updated: "2026-11"
=======
seasons: [s21, s20]
status: demo
updated: "2026-09"
>>>>>>> 23d5fe276eaf8d32fbdc2b5838776edb06b2f581
tags: [dk, caballero, blade knight, blade master, dragon knight, ignition knight, melee, fuerza]
stats:
  - label: Tipo de combate
    value: "Cuerpo a cuerpo"
  - label: Estadística principal
    value: "Fuerza"
  - label: Dificultad
    value: "Fácil"
  - label: Rol en grupo
    value: "Daño físico y primera línea"
related: [dark-knight-skills, quest-evolucion, segunda-quest, sword-of-destruction]
---

## Introducción

El Dark Knight es el guerrero clásico de MU: aguanta mucho daño, pega fuerte y es la clase más sencilla para empezar. En party suele ir delante, atrayendo a los monstruos.
<<<<<<< HEAD

Personaje de combate cuerpo a cuerpo con gran poder físico y sin magia. Va al frente de la party absorbiendo golpes y recuperándose con pociones. Ataca a un solo objetivo y termina lo que empieza.
=======
>>>>>>> 23d5fe276eaf8d32fbdc2b5838776edb06b2f581

## Datos

| Dato | Valor |
|---|---|
| Creación | Libre |
| Ciudad inicial | Lorencia |
<<<<<<< HEAD
| Puntos por nivel | 5 (6 tras la 2.ª quest) |
| Estadísticas iniciales | Fuerza 28, Agilidad 20, Vitalidad 25, Energía 10 |
| Armas | Espadas, hachas y mazas, a una o dos manos, con escudo o con dos armas. |

### Estadísticas iniciales

| Dato | Valor |
|---|---|
| Puntos por nivel | 5 |
| Fuerza | 28 |
| Agilidad | 20 |
| Vitalidad | 25 |
| Energía | 10 |
| Vida inicial | 110 |
| Maná inicial | 20 |
| Vida por nivel | 2 |
| Maná por nivel | 0,5 |
| Vida por punto de Vitalidad | 3 |
| Maná por punto de Energía | 1 |

### Bonificación de stats

Desde la Season 9 EP2, al pasar ciertos valores de una estadística se gana un bono extra:

| Bono | Estadística | Tramo 1 | Tramo 2 | Tramo 3 |
|---|---|---|---|---|
| Increase Damage | Fuerza | 0 – 10 % | 10 – 30 % | 30 – 45 % |
| Increase Defense | Agilidad | 0 – 10 % | 10 – 30 % | 30 – 45 % |

### Fórmulas

| Concepto | Fórmula |
|---|---|
| Daño mínimo | Fuerza ÷ 6 |
| Daño máximo | Fuerza ÷ 4 |
| Tasa de ataque (PvM) | Nivel × 5 + Agilidad × 1,5 + Fuerza ÷ 4 |
| Tasa de ataque (PvP) | Nivel × 3 + Agilidad × 4,5 |
| Defensa | Agilidad ÷ 3 + defensa del escudo |
| Velocidad de ataque | Agilidad ÷ 15 |
| Tasa de defensa (PvM) | Agilidad ÷ 3 + tasa de defensa del escudo |
| Tasa de defensa (PvP) | Nivel × 2 + Agilidad × 0,5 |
| AG | Fuerza × 0,15 + Agilidad × 0,2 + Vitalidad × 0,3 + Energía × 1 |
| Daño elemental | Daño del Pentagram + Fuerza ÷ 6 (mín.) o ÷ 4 (máx.) |
| Defensa elemental | Defensa del Pentagram + Agilidad ÷ 3 |
| Por cada Master Level | 40 de SD, 2 de vida y 0,5 de maná |
| Combo (0.97 – Season 9) | Daño de la primera skill + (Fuerza + Agilidad + Energía) ÷ 2 |
| Combo (Season 9 en adelante) | Fuerza × 1,5 + Agilidad + Energía + daño de la última skill usada |
| Swell Life (%) | 12 + Energía ÷ 20 + Vitalidad ÷ 100 + (miembros de la party − 1) |

### Cambios por Season

| Season | Cambio |
|---|---|
| Season 9 | +30 % de poder de ataque al llevar dos armas iguales de una mano (+10 % si son distintas). |
| Season 12 EP2 | La velocidad de ataque máxima queda limitada a 288. |
| Season 22 EP1 | Mejora de stats: nueva opción **Rage Attack Power**, que crece con los stats, y se quita *Skill Attack Power (%)*. **Fire Blow** pasa a ser skill normal (nivel 380 y 1.090 de Fuerza), sin daño adicional pero con más daño base; en el Master Skill Tree sustituye a Blow (hace falta *Fire Blow Mastery* con 10 puntos). **Swell Life** se lanza más rápido y dura 1 hora. Se reinician stats, Master Skill Tree y Skill Enhance. Cambian la velocidad de ataque máxima y el daño, consumo, alcance y número de golpes de algunas skills. Ver {{< relref "actualizacion-season-22" >}}. |
=======
| Puntos por nivel | 5 por nivel (6 tras la 2.ª quest) |
| Estadísticas iniciales | Fuerza 28, Agilidad 20, Vitalidad 25, Energía 10 |
| Armas | Espadas, hachas y mazas, a una o dos manos, con escudo o con dos armas. |
>>>>>>> 23d5fe276eaf8d32fbdc2b5838776edb06b2f581

## Build

La Fuerza es su estadística principal: sube el daño y permite equipar las mejores armas. La Agilidad aporta velocidad y defensa, y la Vitalidad, vida. La Energía mejora el daño de las habilidades y el AG, pero se suele dejar baja.

{{< nota >}}El reparto ideal cambia según el servidor, el equipo y si juegas caza, eventos o PvP.{{< /nota >}}
<<<<<<< HEAD

### Formas de jugarlo

| Build | Cómo es |
|---|---|
| Fuerza | Usa las armas más fuertes para hacer el máximo daño. |
| Agilidad | Guerrero de espada y escudo con mucha defensa. |
| Vitalidad | Aguanta muchísimo castigo gracias a su gran vida, pociones y buffs. |
| Energía | Su buff Swell Life aumenta la vida de la party según su Energía. |

### Party recomendada

- Dark Knight, Dark Wizard y Fairy Elf
- Dark Knight, Rune Wizard y Magic Gladiator
- Dark Knight, Summoner y Slayer
=======
>>>>>>> 23d5fe276eaf8d32fbdc2b5838776edb06b2f581

## Skills

Habilidades más conocidas: Twisting Slash (ataque en área para cazar), Death Stab (daño a un objetivo, muy usado en PvP), Rageful Blow y el **Combo**, que se desbloquea con la 2.ª quest de evolución y encadena tres habilidades para hacer daño extra.

{{< guia "dark-knight-skills" >}}

- Las skills de arma se aprenden del arma equipada y se pierden al cambiarla, salvo que la nueva tenga la misma skill.
- El resto de skills se aprenden con su orb y piden un nivel mínimo.

## Equipo

- **Armas:** Espadas, hachas y mazas, a una o dos manos, con escudo o con dos armas.
<<<<<<< HEAD

### Alas

| Nombre | Clase | Nivel |
|---|---|---|
| Wing of Satan | Blade Knight | 180 |
| Wing of Dragon | Blade Knight | 215 |
| Wing of Chaos | Blade Knight | 290 |
| Wing of Storm | Blade Master | Master Level |
| Wings of Flame God | Dragon Knight | 800 (4.ª quest) |
| Wings of Extinction | Quinta clase | 1200 (5.ª quest) |

{{< nota >}}La guía oficial de Webzen usa otros nombres para algunas de estas alas: 5.º nivel: **Wings of Destruction** (aquí, Wings of Extinction). Los de esta tabla vienen de Guía Mu Online. Lista completa en {{< relref "catalogo-alas-y-capas" >}}.{{< /nota >}}
=======
- Sets y alas recomendados por etapa: {{< pendiente >}}
>>>>>>> 23d5fe276eaf8d32fbdc2b5838776edb06b2f581

## Progresión

| Clase | Cómo se consigue |
|---|---|
| Dark Knight | Creación |
| Blade Knight | 1.ª quest (nivel 150) |
| Blade Master | 3.ª quest (nivel 400) |
| Dragon Knight | 4.ª quest (nivel 800) |
| Ignition Knight | 5.ª quest (nivel 1200) |

{{< guia "quest-evolucion" >}}

## Consejos

{{< consejo >}}Haz la 2.ª quest de evolución en cuanto llegues a nivel 220: el Blade Knight necesita la parte de la Dark Stone para aprender el Combo.{{< /consejo >}}

## Fuentes

<<<<<<< HEAD
- [Guía Mu Online · Dark Knight](https://guiamuonline.com/personajes/dark-knight)
=======
>>>>>>> 23d5fe276eaf8d32fbdc2b5838776edb06b2f581
- [ViciadosMU · Clases de MU Online](https://viciadosmu.com.br/en/sobre-mu/classes-de-mu-online)
- [MU Online AI · Guía de quests de clase](https://www.muonline.ai/guide/en/muonline-class-quests)
