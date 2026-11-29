---
title: Magic Gladiator
description: "Clase híbrida que combina espada y magia. Se desbloquea a nivel 220 y gana 7 puntos por nivel."
weight: 4
<<<<<<< HEAD
seasons: [s22, s21, s20]
status: demo
updated: "2026-11"
=======
seasons: [s21, s20]
status: demo
updated: "2026-09"
>>>>>>> 23d5fe276eaf8d32fbdc2b5838776edb06b2f581
tags: [mg, gladiador, duel master, magic knight, duple knight, hibrido, fuerza, energia]
stats:
  - label: Tipo de combate
    value: "Cuerpo a cuerpo o magia"
  - label: Estadística principal
    value: "Fuerza o Energía"
  - label: Dificultad
    value: "Media"
  - label: Rol en grupo
    value: "Daño físico o mágico"
<<<<<<< HEAD
related: [magic-gladiator-skills, quest-evolucion, tercera-quest, dark-knight, dark-wizard]
=======
related: [quest-evolucion, tercera-quest, dark-knight, dark-wizard]
>>>>>>> 23d5fe276eaf8d32fbdc2b5838776edb06b2f581
---

## Introducción

El Magic Gladiator mezcla las habilidades del Dark Knight y del Dark Wizard. Empieza directamente en su clase avanzada, así que no hace la 1.ª quest de evolución, y gana más puntos por nivel que las clases básicas.

Otras ventajas: puede correr sin importar el nivel de las botas que lleve y puede entrar en los mapas con dos tercios del nivel que piden al resto de clases.

<<<<<<< HEAD
Combina las armas, la defensa y las skills del Dark Knight con los hechizos del Dark Wizard (salvo el Teleport). Puede usar sets de mago, de guerrero y sus propios sets, y gana 7 puntos por nivel.

=======
>>>>>>> 23d5fe276eaf8d32fbdc2b5838776edb06b2f581
## Datos

| Dato | Valor |
|---|---|
| Creación | Tener un personaje de nivel 220 |
| Ciudad inicial | Lorencia |
<<<<<<< HEAD
| Puntos por nivel | 7 |
=======
| Puntos por nivel | 7 por nivel |
>>>>>>> 23d5fe276eaf8d32fbdc2b5838776edb06b2f581
| Estadísticas iniciales | Fuerza 26, Agilidad 26, Vitalidad 26, Energía 26 |
| Armas | Espadas y bastones mágicos. Puede usar armas de Dark Knight y de Dark Wizard. |

{{< nota >}}Algunas versiones antiguas indican 16 de Energía.{{< /nota >}}

<<<<<<< HEAD
### Estadísticas iniciales

| Dato | Valor |
|---|---|
| Puntos por nivel | 7 |
| Fuerza | 26 |
| Agilidad | 26 |
| Vitalidad | 26 |
| Energía | 26 |
| Vida inicial | 110 |
| Maná inicial | 60 |
| Vida por nivel | 1 |
| Maná por nivel | 1 |
| Vida por punto de Vitalidad | 2 |
| Maná por punto de Energía | 2 |

### Bonificación de stats

Desde la Season 9 EP2, al pasar ciertos valores de una estadística se gana un bono extra:

| Bono | Estadística | Tramo 1 | Tramo 2 | Tramo 3 |
|---|---|---|---|---|
| Increase Damage | Fuerza | 1 – 1.500: 0 – 10 % | 1.501 – 2.000: 10 – 30 % | 2.001 – 3.000: 30 – 45 % |
| Increase Wizardry Damage | Energía | 1 – 1.500: 0 – 10 % | 1.501 – 2.000: 10 – 30 % | 2.001 – 3.000: 30 – 45 % |

{{< nota >}}La guía oficial de Webzen da para la Energía del Magic Gladiator otros tramos: 1 – 1.800, 1.801 – 2.500 y 2.501 – 3.000, con los mismos porcentajes. Ver {{< relref "especializacion-de-stats" >}}.{{< /nota >}}

### Fórmulas

| Concepto | Fórmula |
|---|---|
| Daño mínimo | Fuerza ÷ 6 + Energía ÷ 12 |
| Daño máximo | Fuerza ÷ 4 + Energía ÷ 8 |
| Daño mágico | Energía ÷ 9 (mín.) a Energía ÷ 4 (máx.) |
| Tasa de ataque (PvM) | Nivel × 5 + Agilidad × 1,5 + Fuerza ÷ 4 |
| Tasa de ataque (PvP) | Nivel × 3 + Agilidad × 3,5 |
| Defensa | Agilidad ÷ 5 + defensa del escudo |
| Velocidad de ataque | Agilidad ÷ 15 (física) y Agilidad ÷ 20 (mágica) |
| Tasa de defensa (PvM) | Agilidad ÷ 3 + tasa de defensa del escudo |
| Tasa de defensa (PvP) | Nivel × 2 + Agilidad × 0,25 |
| AG | Fuerza × 0,2 + Agilidad × 0,25 + Vitalidad × 0,3 + Energía × 0,15 |
| Daño elemental | Daño del Pentagram + Fuerza ÷ 10 + Energía ÷ 14 (mín.) o Fuerza ÷ 6 + Energía ÷ 8 (máx.) |
| Defensa elemental | Defensa del Pentagram + Agilidad ÷ 5 |
| Por cada Master Level | 40 de SD, 1 de vida y 1 de maná |

### Cambios por Season

| Season | Cambio |
|---|---|
| Season 12 EP2 | La velocidad de ataque máxima queda limitada a 351. |
| Season 22 EP1 | Mejora del tipo Knight con espada a una mano: nueva opción **Fighting Spirit Attack Power**, que se aplica con Crusher Charge y crece con los stats. Con la mejora de **Crusher Charge**, Chaos Blade e Ice Blood ganan 6 de alcance. Se reinician stats, Master Skill Tree y Skill Enhance. Cambian la velocidad de ataque máxima y el daño, consumo, alcance y número de golpes de algunas skills. Ver {{< relref "actualizacion-season-22" >}}. |

=======
>>>>>>> 23d5fe276eaf8d32fbdc2b5838776edb06b2f581
## Build

Dos caminos: el **MG de Fuerza**, que pega con espada, o el **MG de Energía**, que lanza magia. Como referencia, una build de Fuerza pensada para PvP reparte aproximadamente un 45 % en Fuerza, un 35 % en Agilidad y un 10 % en Vitalidad y Energía.

{{< nota >}}El reparto ideal cambia según el servidor, el equipo y si juegas caza, eventos o PvP.{{< /nota >}}

<<<<<<< HEAD
### Formas de jugarlo

| Build | Cómo es |
|---|---|
| Agilidad | Se juega casi como un Dark Knight de Agilidad, aunque no puede equipar las armas que exigen ser Blade Knight. |
| Energía | Parecido al Dark Wizard de Energía: más alcance y daño, muy útil en party. |
| Vitalidad | Fuerza suficiente para armaduras pesadas; como un Dark Knight de Vitalidad, pero con más puntos. |

### Party recomendada

- Magic Gladiator, Dark Lord y Summoner
- Magic Gladiator, Dark Knight y Rune Wizard

=======
>>>>>>> 23d5fe276eaf8d32fbdc2b5838776edb06b2f581
## Skills

Habilidades más conocidas: Power Slash, Fire Slash, Flame Strike y Gigantic Storm, además de habilidades compartidas con el Dark Knight y el Dark Wizard.

<<<<<<< HEAD
{{< guia "magic-gladiator-skills" >}}

## Equipo

- **Armas:** Espadas y bastones mágicos. Puede usar armas de Dark Knight y de Dark Wizard.

### Alas

| Nombre | Clase | Nivel |
|---|---|---|
| Wing of Darkness | Magic Gladiator | 215 |
| Wing of Chaos | Magic Gladiator | 290 |
| Wing of Magic | Magic Gladiator | 290 |
| Wing of Ruin | Duel Master | Master Level |
| Wings of Annihilation | Magic Knight | 800 (4.ª quest) |
| Wings of Punishment | Quinta clase | 1200 (5.ª quest) |
=======
## Equipo

- **Armas:** Espadas y bastones mágicos. Puede usar armas de Dark Knight y de Dark Wizard.
- Sets y alas recomendados por etapa: {{< pendiente >}}
>>>>>>> 23d5fe276eaf8d32fbdc2b5838776edb06b2f581

## Progresión

| Clase | Cómo se consigue |
|---|---|
| Magic Gladiator | Creación |
| Duel Master | 3.ª quest (nivel 400) |
| Magic Knight | 4.ª quest (nivel 800) |
| Duple Knight | 5.ª quest (nivel 1200) |

Empieza ya como clase avanzada, así que no hace la 1.ª quest de evolución ni necesita la 2.ª para hacer la 3.ª.

{{< guia "quest-evolucion" >}}

## Consejos

{{< consejo >}}No necesita la 2.ª quest para hacer la 3.ª quest de evolución.{{< /consejo >}}

## Fuentes

<<<<<<< HEAD
- [Guía Mu Online · Magic Gladiator](https://guiamuonline.com/personajes/magic-gladiator)
=======
>>>>>>> 23d5fe276eaf8d32fbdc2b5838776edb06b2f581
- [MU Online Fanz · Magic Gladiator](https://www.muonlinefanz.com/guide/characters/mg/)
- [Mu Online Guide · Magic Gladiator](https://guidemuonline.com/characters/magic-gladiator)
- [MU Online AI · Guía de quests de clase](https://www.muonline.ai/guide/en/muonline-class-quests)
