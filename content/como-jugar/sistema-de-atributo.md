---
title: "Sistema de Elementos"
description: "Cómo funcionan los elementos, el Pentagram y los Errtel: tabla de ventajas, tipos de Pentagram, mejoras en Adniel y valores de cada opción."
weight: 43
seasons: [archivo]
status: demo
reescrita: true
updated: "2026-11"
tags: [elementos, pentagram, errtel, acheron, adniel, pvp]
stats:
  - label: Tipo
    value: "Sistema de equipo"
  - label: Desbloqueo
    value: "Season 8 · nivel 100"
  - label: Recursos
    value: "Mithril, Elixir, Jewel of Harmony, Spirit Powder"
  - label: Nivel requerido
    value: "100"
related: [todo-sobre-el-sistema-de-elementos, todo-sobre-los-pentagram, todo-sobre-acheron]
---

## Resumen

El **sistema de elementos** llegó en 2012 y añade un segundo tipo de daño y defensa, aparte del normal. Funciona igual en PvP y en PvM, y el daño elemental se ve aparte, en el color de su elemento.

Las piezas son tres:

- El **Pentagram**: un objeto que va en una ranura propia del equipo y da el elemento al personaje.
- Los **Errtel**: piedras que se encajan en las ranuras del Pentagram y le dan opciones.
- **Adniel**: el NPC de Acheron (36, 216) que crea, mejora y descompone todo esto.

Para las fórmulas de daño por clase, mira [Todo sobre el sistema de elementos]({{< relref "todo-sobre-el-sistema-de-elementos" >}}). Para la lista de Pentagram con sus opciones, [Todo sobre los Pentagram]({{< relref "todo-sobre-los-pentagram" >}}).

## Qué elemento gana a cuál

Hay cinco elementos: **Fire**, **Water**, **Earth**, **Wind** y **Darkness**. Cada uno es fuerte contra dos y débil contra otros dos. Contra un rival sin elemento siempre pegas al 120%.

| Atacante ↓ / Defensor → | Fire | Water | Earth | Wind | Darkness | Sin elemento |
|---|---|---|---|---|---|---|
| **Fire** | 100% | 80% | 90% | 110% | 120% | 120% |
| **Water** | 120% | 100% | 80% | 90% | 110% | 120% |
| **Earth** | 110% | 120% | 100% | 80% | 90% | 120% |
| **Wind** | 90% | 110% | 120% | 100% | 80% | 120% |
| **Darkness** | 80% | 90% | 110% | 120% | 100% | 120% |

Por ejemplo, con un Pentagram de fuego pegas al 120% a un monstruo de oscuridad. En **PvP** el daño elemental sube un 30% más.

Desde eX702, la ventana del Pentagram muestra contra qué elementos eres fuerte y débil. Sin Pentagram equipado sale **Non-Elemental**, y todos los elementos aparecen como contrarios. Contra un elemento débil ganas un 10% aproximado de ataque y defensa (un 20% si es muy débil), y contra uno fuerte los pierdes en la misma medida. Cuadra con la tabla de arriba:

| Muy débil contra ti | Débil contra ti | Tu elemento | Fuerte contra ti | Muy fuerte contra ti |
|---|---|---|---|---|
| Darkness | Wind | **Fire** | Earth | Water |
| Fire | Darkness | **Water** | Wind | Earth |
| Earth | Water | **Wind** | Fire | Darkness |
| Water | Fire | **Earth** | Darkness | Wind |
| Wind | Earth | **Darkness** | Water | Fire |

## El Pentagram

### Tipos originales

| Pentagram | Daño mín. | Daño máx. | Defensa | Nivel |
|---|---|---|---|---|
| Muren Book of Magic | 30 | 45 | 30 | 100 |
| Scroll of Etramu | 50 | 70 | 50 | 200 |

### Nuevos (Season 8 Episodio 1)

Se añadieron diez más, todos de nivel 300. Tienen un número limitado de **intercambios** (de 1 a 5 de inicio, ampliable hasta 255).

| Pentagram | Daño mín. | Daño máx. | Defensa | Intercambios |
|---|---|---|---|---|
| Iron Shield Wall of the Lorencia Knights | 96 | 129 | 231 | 5 |
| Hero Elixir | 134 | 180 | 184 | 5 |
| Gladiator's Dagger | 168 | 227 | 132 | 5 |
| Kundun's Madness Blade | 181 | 245 | 249 | 1 |
| Kundun's Magic Spell Scroll | 181 | 245 | 249 | 1 |
| Stronghold of the Empire Guardians | 181 | 245 | 249 | 1 |
| Ancient Icarus Scroll | 181 | 245 | 249 | 1 |
| Arca's Prophecy | 209 | 284 | 288 | 1 |
| Antonia's Sword | 209 | 284 | 288 | 1 |
| Kundun's Seal Scroll | 209 | 284 | 288 | 1 |

Estos diez pueden tener hasta **dos opciones únicas**. Los dos originales no. Cada opción solo se activa si los Errtel encajados cumplen un requisito:

| Opción | Qué hace | Requisito |
|---|---|---|
| Pentagram Damage Increase +10% | +10% al daño base del Pentagram | Anger rank 2, nivel 3 |
| Pentagram Defense Increase +10% | +10% a la defensa base del Pentagram | Anger rank 2, nivel 3 |
| Element Critical Damage Increase +10% | +10% de daño crítico elemental (solo sobre el daño máximo) | Anger rank 2, nivel 3 |
| Element Transmission Defense +5% | El 5% de tu defensa normal se suma a la elemental | Anger y Blessing rank 3, nivel 5 |
| Damage Property to add +1% | El 1% del último daño normal se suma como daño elemental | Anger y Blessing rank 3, nivel 5 |
| Increased Defense Rate Element 5% | +5% de evasión elemental | Blessing e Integrity rank 3, nivel 6 |
| Increased Attack Rate Element 5% | +5% de precisión elemental | Blessing, Integrity y Divinity rank 3, nivel 6 |

### Dónde cae

Cae en **Acheron** (cualquier monstruo) y en algunos jefes del continente: Gorgon (Dungeon), Balrog (Lost Tower), Hydra (Atlans), Phoenix of Darkness (Icarus) y Hell Maine (Aida). Sale con entre 1 y 5 ranuras.

### Subir de nivel

Del +1 al +9 se sube como cualquier objeto. Del +10 al +15 se hace en la **Chaos Machine**:

| Nivel | Materiales | Éxito |
|---|---|---|
| +10 | 1 Chaos, 1 Bless, 1 Soul | 60% |
| +11 | 1 Chaos, 2 Bless, 2 Soul | 55% |
| +12 | 1 Chaos, 3 Bless, 3 Soul | 50% |
| +13 | 1 Chaos, 4 Bless, 4 Soul | 45% |
| +14 | 1 Chaos, 5 Bless, 5 Soul | 40% |
| +15 | 1 Chaos, 6 Bless, 6 Soul | 30% |

{{< consejo >}}Si falla, el Pentagram **desaparece**. Tampoco se puede reparar la opción con Jewel of Life.{{< /consejo >}}

### Intercambios

Cada vez que comercias con un Pentagram, pierde un punto de intercambio (los normales empiezan con 5). Cuando llega a 0, ya no se puede comerciar.

### Ver sus propiedades

**Alt + clic derecho** sobre el Pentagram abre su ventana. Ahí ves el nivel, el elemento, el daño, la defensa y los Errtel encajados con su rank y sus opciones. Cada ranura admite un Errtel concreto:

1. Slot of Anger → Errtel of Anger
2. Slot of Blessing → Errtel of Blessing
3. Slot of Integrity → Errtel of Integrity
4. Slot of Divinity → Errtel of Divinity
5. Slot of Radiance → Errtel of Radiance (la fuente también la llama Gale)

En el momento de la guía, la ranura 5 y los rank 4 y 5 aún no estaban activos.

### Descomponerlo

Adniel puede descomponer un Pentagram con un **Jewel of Harmony**. Hay un 50% de éxito, y si sale bien da uno de estos materiales: Mithril Fragment, Mithril, Elixir Fragment, Elixir o Jewel Combination Frame.

## Los Errtel

### Crear un Errtel

Se crean en Adniel a partir de materiales. Si la combinación falla, se pierden.

- **Mithril Fragment** (cae de monstruos): con 5 del mismo elemento se hace un **Mithril**. El elemento del Mithril decide el del Errtel.
- **Elixir Fragment** (cae de monstruos): con 5 se hace un **Elixir**, que es el contenedor del Mithril.
- **Mithril + Elixir** → Errtel.

### Subir de nivel (+0 a +10)

También en Adniel, con **1 Errtel + 1 Jewel of Bless + 1 Jewel Combination Frame**. El Zen sube 50.000 por nivel: 100.000 para el +1 y 550.000 para el +10. Si falla, el Errtel desaparece.

### Subir de rank

Cada rank nuevo añade una **opción aleatoria**, nunca repetida, y el orden de las opciones puede cambiar. Al subir de rank, el nivel del Errtel vuelve a **+0**. Si falla, se pierden todos los materiales.

Para cada rank se necesita un Errtel **+7**, un objeto **Ancient +7 con +4 de opción** o más, y lo siguiente:

| Rank | Spirit Powder | Jewel of Bless | Jewel of Soul |
|---|---|---|---|
| 2 | 1 | 1 | 1 |
| 3 | 2 | 2 | 2 |
| 4 | 3 | 3 | 3 |
| 5 | 4 | 4 | 4 |

El **Spirit Powder** cae de los jefes de elementos de Acheron. La probabilidad de éxito depende del precio de venta en tienda del Ancient que uses.

{{< nota >}}Al arrastrar un Errtel a la ventana del Pentagram hay una pequeña probabilidad de que se destruya.{{< /nota >}}

### Valores de las opciones

Cada opción crece con el nivel del Errtel siguiendo una de estas series:

| Serie | +0 | +1 | +2 | +3 | +4 | +5 | +6 | +7 | +8 | +9 | +10 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| **A** | 5 | 6 | 7 | 8 | 9 | 10 | 12 | 14 | 16 | 18 | 20 |
| **B** | 30 | 33 | 38 | 45 | 54 | 65 | 78 | 93 | 113 | 138 | 168 |
| **C** | 30 | 35 | 43 | 54 | 66 | 80 | 97 | 117 | 142 | 172 | 207 |
| **D** | 10 | 13 | 17 | 22 | 28 | 35 | 43 | 52 | 62 | 73 | 85 |
| **E** | 5 | 7 | 9 | 11 | 13 | 15 | 18 | 21 | 24 | 27 | 30 |
| **F** | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 10 | 12 | 15 |
| **G** | 10 | 15 | 20 | 25 | 30 | 35 | 40 | 45 | 50 | 55 | 60 |
| **H** | 20 | 25 | 30 | 35 | 40 | 50 | 60 | 70 | 80 | 90 | 100 |
| **I** | 500 | 550 | 600 | 650 | 700 | 750 | 800 | 850 | 900 | 950 | 1000 |

Cada Errtel tiene una opción por rank. Donde pone «una de», al subir de rank sale solo una de ellas:

**Errtel of Anger (ranura 1)**

| Rank | Opción | Serie |
|---|---|---|
| 1 | Daño elemental | B |
| 2 | Ataque contra un elemento (fuego, agua, tierra, viento u oscuridad), % | A |
| 3 | Daño de ataque elemental en PvP / en PvM | C |
| 4 | Daño elemental a distancia / cuerpo a cuerpo en PvP | C |
| 5 | Probabilidad de crítico elemental en PvP / en PvM, % | A |

**Errtel of Blessing (ranura 2)**

| Rank | Opción | Serie |
|---|---|---|
| 1 | Defensa elemental | D |
| 2 | Defensa contra un elemento (fuego, agua, tierra, viento u oscuridad), % | A |
| 3 | Defensa elemental en PvP / en PvM | D |
| 4 | Defensa elemental a distancia / cuerpo a cuerpo en PvP | D |
| 5 | Daño elemental en PvP / en PvM, % | A |

**Errtel of Integrity (ranura 3)**

| Rank | Opción | Serie |
|---|---|---|
| 1 | Precisión de ataque elemental, % | A |
| 2 | Ataque contra un elemento (fuego, agua, tierra, viento u oscuridad), % | A |
| 3 | Daño de ataque elemental en PvP / en PvM | C |
| 4 | Daño elemental a distancia / cuerpo a cuerpo en PvP | C |
| 5 | Daño elemental en PvP / en PvM, % | E |

**Errtel of Divinity (ranura 4)**

| Rank | Opción | Serie |
|---|---|---|
| 1 | Evasión elemental, % | A |
| 2 | Defensa contra un elemento (fuego, agua, tierra, viento u oscuridad), % | A |
| 3 | Defensa elemental en PvP / en PvM | D |
| 4 | Defensa elemental a distancia / cuerpo a cuerpo en PvP | D |
| 5 | Absorción de daño elemental en PvP / en PvM, % | E |

**Errtel of Radiance (ranura 5)**

| Rank | Opción | Serie |
|---|---|---|
| 1 | Probabilidad de aplicar efectos elementales, % | F |
| 2 | Fuerza, Agilidad, Energía o Vitalidad | G |
| 3 | HP, Maná o AG máximos | H |
| 3 | SD máximo | I |
| 4 | Probabilidad de golpe excelente elemental en PvP / en PvM, % | A |
| 5 | Probabilidad de daño elemental adicional, % | F |

## Fuentes

- [Guía Mu Online · Sistema de Elementos](https://www.guiamuonline.com/sistema-de-atributo-como-jugar)
