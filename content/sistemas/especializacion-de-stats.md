---
title: Especialización de stats
description: "Bonus que da a cada clase su stat principal (Stat Specialization) por tramos de puntos, y la fórmula con la que cada stat sube el daño de los skills."
weight: 45
seasons: [archivo]
status: demo
reescrita: true
updated: "2026-11"
tags: [stat specialization, especialización, stats, fuerza, agilidad, energía, vitalidad, fórmulas, daño de skills]
stats:
  - label: Tipo
    value: Bonus por stat
  - label: Tramos
    value: 3, hasta 3.000 puntos
  - label: Bonus máximo
    value: 45 %
related: [clases, catalogo-skills]
---

## Resumen

Cada clase tiene uno o más **stats de especialización**. Cuantos más puntos tenga el personaje en ese stat, mayor es el bonus que recibe en ciertos efectos (ataque, defensa, magia…).

- Solo cuentan los puntos repartidos por el jugador. Los stats que dan las armas, armaduras, alas o el Master Skill no entran en el cálculo.
- Al pasar el ratón por el stat se ve qué efectos sube y cuánto. También se consulta en la ventana de información del personaje.

{{< nota >}}La guía oficial no indica a qué season pertenece este cambio, que llegó junto a una renovación de personajes. Las páginas de cada clase, basadas en Guía Mu Online, lo sitúan en la **Season 9 EP2** e incluyen también las clases más nuevas.{{< /nota >}}

## Bonus por tramos

El bonus crece dentro de cada tramo de puntos del stat. Para la mayoría de los efectos los tramos son estos:

| Tramo | Puntos del stat | Bonus |
|---|---|---|
| 1 | 1 – 1.500 | 0 % – 10 % |
| 2 | 1.501 – 2.000 | 10 % – 30 % |
| 3 | 2.001 – 3.000 | 30 % – 45 % |

Algunos efectos tienen los tramos desplazados, aunque con los mismos porcentajes:

| Tramo | Elf (Agilidad) | Magic Gladiator (Energía) |
|---|---|---|
| 1 | 1 – 1.800 | 1 – 1.800 |
| 2 | 1.801 – 2.100 | 1.801 – 2.500 |
| 3 | 2.101 – 3.000 | 2.501 – 3.000 |

### Efectos por clase

| Clase | Efecto | Stat | Tramos |
|---|---|---|---|
| Dark Knight | Más poder de ataque | Fuerza | Normales |
| Dark Knight | Más defensa | Agilidad | Normales |
| Dark Wizard | Más poder mágico | Energía | Normales |
| Dark Wizard | Más tasa de ataque | Agilidad | Normales |
| Dark Wizard | Más tasa de ataque en PvP | Agilidad | Normales |
| Elf | Más poder de ataque | Agilidad | Elf |
| Elf | Más tasa de defensa | Agilidad | Elf |
| Elf | Más tasa de defensa en PvP | Agilidad | Elf |
| Summoner | Más poder mágico | Energía | Normales |
| Summoner | Más poder de maldición | Energía | Normales |
| Magic Gladiator | Más poder de ataque | Fuerza | Normales |
| Magic Gladiator | Más poder mágico | Energía | Magic Gladiator |
| Dark Lord | Más poder de ataque | Fuerza | Normales |
| Dark Lord | Más defensa | Agilidad | Normales |
| Rage Fighter | Más poder de ataque | Fuerza | Normales |

La guía solo recoge estas siete clases.

## Daño de los skills según los stats

Con la renovación también se ajustó el daño de algunos skills: ahora sube con los puntos de un stat. La guía da estas fórmulas sin indicar la unidad del resultado.

### Dark Knight (Fuerza)

| Skill | Fórmula |
|---|---|
| Uppercut, Cyclone, Falling Slash, Lunge y Slash | Fuerza / 30 |
| Twisting Slash | Fuerza / 40 |
| Impale | 15 + Fuerza / 35 |
| Death Stab | 70 + Fuerza / 150 |
| Rageful Blow | 60 + Fuerza / 150 |
| Strike of Destruction | 110 + Fuerza / 150 |
| Blood Storm | 170 + Fuerza / 200 |

### Dark Wizard (Energía)

| Skill | Fórmula |
|---|---|
| Energy Ball | 3 + Energía / 30 |
| Fire Ball | 8 + Energía / 30 |
| Power Wave | 14 + Energía / 30 |
| Lightning | 17 + Energía / 40 |
| Meteorite | 21 + Energía / 45 |
| Ice | 10 + Energía / 45 |
| Poison | 12 + Energía / 50 |
| Flame | 25 + Energía / 100 |
| Twister | 35 + Energía / 90 |
| Evil Spirit | 45 + Energía / 150 |
| Hell Fire | 120 + Energía / 200 |
| Aqua Beam | 80 + Energía / 200 |
| Comet Fall | 70 + Energía / 150 |
| Inferno | 100 + Energía / 90 |
| Ice Storm | 80 + Energía / 90 |
| Death Poison | 95 + Energía / 100 |
| Freeze Earth | 150 + Energía / 200 |

### Elf (Agilidad)

| Skill | Fórmula |
|---|---|
| Triple Shot | Agilidad / 100 |
| Penetration | 70 + Agilidad / 200 |
| Ice Arrow | 105 + Agilidad / 150 |
| Multi-Shot | 40 + Agilidad / 200 |
| Poison Arrow | 130 + Agilidad / 100 |

### Summoner (Energía)

| Skill | Fórmula |
|---|---|
| Drain Life | 35 (fijo) |
| Chain Lightning | 70 + Energía / 200 |
| Explosion | 40 + Energía / 150 |
| Requiem | 65 + Energía / 150 |
| Fire Ball | 8 + Energía / 30 |
| Power Wave | 14 + Energía / 30 |
| Meteorite | 21 + Energía / 45 |
| Ice | 10 + Energía / 45 |
| Pollution | 80 + Energía / 150 |
| Lightning Shock | 95 + Energía / 200 |

### Magic Gladiator (Fuerza o Energía)

| Skill | Fórmula |
|---|---|
| Uppercut, Cyclone, Falling Slash, Lunge y Slash | Fuerza / 30 |
| Twisting Slash | Fuerza / 40 |
| Blood Attack | 80 + Fuerza / 150 |
| Power Slash | Fuerza / 100 |
| Flame Strike | 140 + Fuerza / 200 |
| Blood Storm | 170 + Fuerza / 200 |
| Energy Ball | 3 + Energía / 30 |
| Fire Ball | 8 + Energía / 30 |
| Power Wave | 14 + Energía / 30 |
| Lightning | 17 + Energía / 40 |
| Meteorite | 21 + Energía / 45 |
| Ice | 10 + Energía / 45 |
| Poison | 12 + Energía / 50 |
| Flame | 25 + Energía / 100 |
| Twister | 35 + Energía / 90 |
| Evil Spirits | 45 + Energía / 150 |
| Hellfire | 120 + Energía / 200 |
| Aqua Beam | 80 + Energía / 200 |
| Blast | 70 + Energía / 150 |
| Inferno | 100 + Energía / 90 |
| Freeze Earth | 150 + Energía / 200 |
| Gigantic Storm | 110 + Energía / 250 |

### Dark Lord (Fuerza)

| Skill | Fórmula |
|---|---|
| Uppercut, Cyclone, Falling Slash y Lunge | Fuerza / 30 |
| Force | 10 + Fuerza / 40 |
| Force Wave | 50 + Fuerza / 40 |
| Fire Burst | 100 + Fuerza / 100 |
| Electric Spike | 250 + Fuerza / 100 |
| Fire Scream | 130 + Fuerza / 150 |
| Chaotic Diseier | 190 + Fuerza / 150 |

### Rage Fighter (Vitalidad)

| Skill | Fórmula |
|---|---|
| Beast Uppercut | Vitalidad / 200 |
| Cling Blow | Vitalidad / 200 |
| Phoenix Shot | Vitalidad / 200 |

{{< nota >}}La guía escribe «Stamina» para el Rage Fighter, que es la Vitalidad. «Chaotic Diseier» es el nombre tal como aparece en el juego.{{< /nota >}}

## Fuentes

- [Webzen · Stat Specialization](https://muonline.webzen.com/en/gameinfo/guide/detail/47)
