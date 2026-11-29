---
title: "Actualización versión 0.99"
description: "Versión 0.99 (artículos marcados 0.90 en la fuente): Dark Lord, Castle Siege y Land of Trials, Chaos Castle, set items, guilds, tienda personal, objetos +12/+13, cambios en Blood Castle y Devil Square, paquetes de joyas y Kalima."
weight: 5
seasons: [archivo]
status: demo
reescrita: true
updated: "2026-11"
tags: [version 0.99, actualizacion, dark lord, castle siege, chaos castle, kalima, set items]
stats:
  - label: Tipo
    value: "Actualización"
  - label: Desbloqueo
    value: "—"
  - label: Recursos
    value: "—"
  - label: Nivel requerido
    value: "—"
related: [dark-lord, valley-of-loren, land-of-trials]
---

## Resumen

Novedades de la **versión 0.99**, aunque la fuente marca sus artículos como **0.90**: la clase **Dark Lord**, el **Castle Siege** con Land of Trials, el **Chaos Castle**, los **set items** (ancient), alianzas y guerras de **guild**, la **tienda personal**, los objetos **+12 y +13**, cambios en Blood Castle y Devil Square, los paquetes de joyas de Lahap, el Lord Mix y el mapa **Kalima** con Kundun.

## Nueva clase: Dark Lord (0.90)

El **Dark Lord** está pensado para las Guild Wars y el Castle Siege: tiene skills de ataque y también de party. Guía de la clase en [Dark Lord]({{< relref "dark-lord" >}}).

| Puntos por Nivel | Fuerza | Agilidad | Stamina | Energía | Command | Stats Base |
|---|---|---|---|---|---|---|
| 7 | 26 | 20 | 20 | 15 | 25 | 106 |
| HP | Mana | Aumento de vida por cada nivel | Aumento de mana por cada nivel | Aumento de HP por cada Punto | Aumento de mana por cada Punto | 106 |
| 90 | 40 | 1.5 | 1 | 2 | 1.5 | 106 |

### Command, Dark Spirit y Dark Horse

- Su stat propio es **Command**, el más importante para su crecimiento: hace falta para aprender los skills de party y de guild.
- Tiene dos mascotas: el **Dark Spirit**, que camina con él, ataca a los monstruos, gana experiencia, sube de nivel y recibe órdenes según la situación; y el **Dark Horse**, una montura que también sube de nivel y aumenta su daño y su defensa.
- En vez de alas lleva una **capa**, que sube su defensa, su ataque y su Command.

### Otros datos

- Se crea teniendo un personaje de nivel 250 o más, y gana **7 puntos** por nivel.
- Corre y nada sin botas ni guantes.
- Su nivel cuenta como 2/3 del de las clases básicas para entrar a los mapas.

### Estilos de juego

- **Fuerza:** pone en Agilidad lo justo para el equipo, algo en Energía y Command para los skills, y el resto en Fuerza. Equipa objetos de alto nivel con facilidad y caza muy bien, pero tiene poco maná, cazas cortas y no puede usar mascotas.
- **Energía:** pone Fuerza y Agilidad para el equipo y el resto en Energía, que en el Dark Lord sube mucho el daño. Llega a un daño parecido y caza más tiempo gracias al maná, pero le cuesta equiparse y usar mascotas. La penetración de Force Wave y el alcance de Fireburst le dan una caza eficiente.
- **Command:** lo pone casi todo en Command, que sube el ataque y la velocidad del Dark Spirit, cuántos miembros admite su guild, el daño de Electric Spike y la probabilidad de crítico. Compensa su poco daño con el del Dark Spirit, y se esperaba que Command pesara en futuros skills de Castle Siege y de apoyo.
- **Mixto:** lleva el Dark Spirit en el hueco del escudo, monta el Dark Horse y lleva capa. Las dos mascotas se quedan parte de su experiencia y crecen solas: el Spirit gana ataque y velocidad; el Horse, velocidad de movimiento, defensa y reducción de daño, y su skill **Earthquake**.

#### Qué aporta cada stat

| Fuerza | Attack Base, Attack Success Rate, AG , Dark Horse Skill Earth Shake |
|---|---|
| Agilidad | Defensa base, Defense Success Rate, Attack Speed, AG y defensa extra del Dark Horse |
| Stamina | Mayor HP, AG |
| Energía | Aumento el Mana, Attack Base, Skill Damage, Increase Duration y Probability Critical Damage |
| Command | Attack Success Rate, Maximum member Guild, Increase Damage Skill Electric Spike, Probability Critical Damage, Attack Power Dark Spirit, Attack Speed, Attack Power Skill Earthquake |

## Castle Siege (0.90)

Cómo funciona el asedio actual en [Valley of Loren]({{< relref "valley-of-loren" >}}).

### Lo básico

- Hay **1 Castle Siege por servidor**. Se entra a Valley of Loren desde Lorencia (239, 13), sin restricciones. Allí se permite el PvP, y durante el asedio se ataca sin pulsar Ctrl.
- **Requisitos:** un Guild Master de nivel 200 o más (cualquier clase), al menos 20 miembros y una alianza para usar las funciones del castillo. Participan como máximo **3 guilds y sus aliados**. Otros pueden ir como neutrales, pero no pueden ganar.
- Si el guild dueño del castillo se disuelve, lo pierde.

### Calendario semanal

| Fase | Cuándo |
|---|---|
| Registro de guilds | Lunes 6:00 a miércoles 23:59 |
| Tregua | Jueves 0:00 a 6:00 |
| Registro de Sign of Lord | Jueves 6:00 a viernes 18:00 |
| Anuncio del asedio | Viernes 19:00 |
| Preparación del castillo | Sábado 6:00 a 23:00 |
| Batalla | Domingo 18:00 a 21:00 |

{{< nota >}}La fuente da el horario con el texto desordenado («~ Miércoles 11:59pm De Lunes 6:00am»). La tabla es la lectura más probable.{{< /nota >}}

| Estado del Siege | Desde el fin de un asedio hasta el inicio de las alianzas del siguiente solo se puede esperar |
|---|---|
| Periodo De la Tregua | Los guilds anuncian que quieren atacar el castillo |
| Periodo del registro | Periodo de pujas con Sign of Lord para quedar entre las 3 alianzas que asedian |
| Aviso del Siege | Se anuncian los guilds inscritos en el Castle Siege |
| Comienzo De Siege | Hora de salida para el Castle Siege |

### Inscripción

- El Guild Master de la alianza principal se inscribe con el NPC **Guardsman** («Announce»), que muestra también los guilds inscritos y los horarios. Cualquier miembro que esté en Valley of Loren puede entregar Sign of Lord durante el registro.
- Solo entran los 3 primeros de la clasificación: *(Sign of Lord × 5) + miembros del guild + nivel del Guild Master / 4*.

### Durante la batalla

- Los atacantes llevan un icono de espada y los defensores, de escudo. Los Guild Masters llevan una corona: azul en defensa y roja en ataque. Los neutrales no llevan marca y atacan con Ctrl.
- Entre atacantes y defensores no hay penalización de PK, pero sí contra quien no participa. Solo en Valley of Loren. No se puede inscribir nadie durante la batalla.

| Guild Master del equipo Invasor | Guild Master del equipo Defensor |
|---|---|
| Guild Member del equipo Invasor | Guild Member del equipo Defensor |

- Los guilds atacantes forman automáticamente un mismo bando. Para atacar a los tuyos hace falta Ctrl; el daño de área se reduce un 80% contra tu bando y un 60% contra los demás.
- **Cómo se gana:** el Guild Master tiene que estampar el sello en el pedestal de la **torre del dragón**, durante 30 segundos y con los 2 interruptores activados a la vez. Si se cancela o muere, falla. Si lo consigue, la batalla sigue con los bandos intercambiados. Gana el guild que tenga el sello al terminar.
- No se puede usar warp; los defensores pueden entrar al castillo con Town Portal Scroll.

### Pociones de asedio

- **Potion of Bless:** 60 segundos, +20% de daño a puertas y estatuas (no en PvP).
- **Potion of Soul:** 30 minutos, +8 de AG, +50% de defensa contra Lightning e Ice y +20 de velocidad de ataque.
- Sin ellas, las armas se desgastan muy rápido contra puertas y estatuas.
- **Creación** en el Chaos Goblin: 1 Jewel of Bless da 5 Potion of Bless (100.000 Zen) y 1 Jewel of Soul, 5 Potion of Soul (50.000 Zen). Con 2 joyas salen 10 y con 5, 25. Falla si no hay sitio en el inventario.
- Se usan con Q/W/E/R y se asignan con Ctrl + Q/W/E/R. Mientras dura el efecto se ve un icono arriba.

### Soldados NPC

Como los atacantes pueden ser 3 guilds unidos, los defensores pueden comprar soldados (arqueros o lanceros) en el castillo o a los comerciantes de cada bando. Solo los colocan el Guild Master y su asistente, hasta **100** a la vez, y atacan en cuanto empieza el asedio.

### Elementos del castillo

- **Puertas:** hay 6, en tres anillos (exterior, centro e interior); basta romper una para entrar. Solo se atacan durante el asedio y no se reparan hasta que termina. Se mejoran hasta 3 etapas de defensa y durabilidad.
- **Estatuas del guardia:** hay 4. Curan HP, maná y AG a su alrededor (hasta 3 etapas) y se mejoran igual que las puertas. Si caen las 4, cae también el protector de la torre del dragón. Su portal solo lo usan los defensores.
- **Torres de cañón:** protegen a las estatuas y atacan a los que se acercan; se pueden atacar como las puertas.
- **Torre del dragón:** al fondo del castillo, con una entrada blindada y el pedestal del sello en lo alto. Para entrar hay que destruir las 4 torres guardianas.
- **Armas de asedio:** cada bando tiene las suyas en su campo, y se elige dónde atacar.

### Gestión del castillo

El señor del castillo usa el NPC **Senior**, en la torre del dragón, para mantener y mejorar las 6 puertas y 4 estatuas y fijar impuestos. No se puede reparar ni mejorar durante el asedio. El estado de las puertas se ve por colores: rojo destruida, naranja necesita reparación y blanco normal.

#### Mejora de las puertas

| Mejora | 0(Basico) | Etapa 1 | Etapa 2 | Etapa 3 |
|---|---|---|---|---|
| Hp | 500000 | 800000 | 1500000 | 3000000 |
| Defensa | 100 | 180 | 300 | 520 |

| Mejora | Etapa 1 | Etapa 2 | Etapa 3 |
|---|---|---|---|
| Hp | 2 Jewel of Guardian + 1.000.000 zen | 3 Jewel of Guardian + 1.000.000 zen | 4 Jewel of Guardian + 1.000.000 zen |
| Defensa | 2 Jewel of Guardian + 3.000.000 zen | 3 Jewel of Guardian + 3.000.000 zen | 4 Jewel of Guardian + 3.000.000 zen |

#### Mejora de las estatuas

| Mejora | 0(Basico) | Etapa 1 | Etapa 2 | Etapa 3 |
|---|---|---|---|---|
| Hp | 400000 | 750000 | 1300000 | 2500000 |
| Defensa | 80 | 180 | 340 | 550 |
| Recuperación de HP | 0% | 1% | 2% | 3% |

| Mejora | Etapa 1 | Etapa 2 | Etapa 3 |
|---|---|---|---|
| Hp | 3 Jewel of Guardian + 1.000.000 zen | 5 Jewel of Guardian + 1.000.000 zen | 7 Jewel of Guardian + 1.000.000 zen |
| Defensa | 3 Jewel of Guardian + 3.000.000 zen | 5 Jewel of Guardian + 3.000.000 zen | 7 Jewel of Guardian + 3.000.000 zen |
| Recuperación de HP | 3 Jewel of Guardian + 5.000.000 zen | 5 Jewel of Guardian + 5.000.000 zen | 7 Jewel of Guardian + 5.000.000 zen |

### Impuestos

- El señor fija un impuesto sobre los NPC y otro sobre el Chaos Goblin, que se suma a los precios. Solo se puede cambiar desde 2 horas después del asedio hasta el siguiente, y no se aplica en las 2 horas del asedio.
- No pagan impuesto Sebina, Marlon, el Guild Master NPC, Charon y el mensajero del Archangel.
- Lo recaudado se ve en el Senior. Solo el señor puede retirarlo, como máximo **50.000.000 Zen** por vez. Los costes de mantenimiento salen de su inventario.

### Minimapa y órdenes

Durante el asedio, los dos bandos ven abajo a la derecha un minimapa con su posición, la del Guild Master, el despliegue y el estado del castillo; con **Tab** se amplía. Los Guild Masters pueden dar órdenes de ataque (espada), defensa (escudo) o parada (bandera) a hasta 7 grupos.

### Life Stone

La crean el Guild Master o su asistente, solo del bando atacante, en 60 segundos. Sirve de punto de reaparición para el guild y cura HP, maná y AG en 3 casillas a su alrededor. Ambos bandos pueden destruirla. Se crea en el Chaos Goblin con 5 Jewel of Bless + 5 Jewel of Soul + 1 Jewel of Guardian + 1 Jewel of Chaos + 5.000.000 de Zen.

### Skills de asedio

Solo funcionan durante el Castle Siege, en Valley of Loren.

| Skill | Clase | Daño | Maná | AG | Distancia | Notas |
|---|---|---|---|---|---|---|
| Crescent Moon Slash | Blade Knight | 90 | 22 | 15 | 4 | — |
| Wind Blades | Soul Master | 90 | 150 | 10 | 46 | Doble impacto |
| Starfall | Muse Elf | 120 | 20 | 15 | 8 | — |
| Spiral Slash | Magic Gladiator | 75 | 20 | 15 | 5 | Con espada; doble golpe vertical |
| Mana Rays | Magic Gladiator | 85 | 130 | 7 | 6 | Con bastón; doble golpe vertical |
| Fire Spines | Dark Lord | 150 | 30 | 10 | 6 | — |

### Land of Trials

Un mapa de caza aparte, en Valley of Loren (140, 101), que gestiona el señor del castillo. Su guild y sus aliados entran sin restricciones; al resto se le puede cobrar entrada o prohibir el paso. No se puede usar el comando M. Guía en [Land of Trials]({{< relref "land-of-trials" >}}).

#### Axe Warrior

| Nivel | HP | Daño Máximo | Daño Mínimo | Defensa | Defense Success Rate |
|---|---|---|---|---|---|
| 75 | 11500 | 255 | 290 | 195 | 125 |
| Monstruo guerrero que guarda estas tierras y no deja pasar a los forasteros. |  |  |  |  |  |

#### Lizard Warrior

| Nivel | HP | Daño Máximo | Daño Mínimo | Defensa | Defense Success Rate |
|---|---|---|---|---|---|
| 78 | 15000 | 270 | 320 | 210 | 140 |
| El Lizard Warrior vivía en Land of Trails hasta que la maldición de Erohim deformó su cuerpo. Ataca con brutalidad y después devora a sus víctimas. |  |  |  |  |  |

#### Poison Golem

| Nivel | HP | Daño Máximo | Daño Mínimo | Defensa | Defense Success Rate |
|---|---|---|---|---|---|
| 84 | 25000 | 375 | 425 | 275 | 190 |
| El Poison Golem desapareció por la maldición de Erohim y renació en los pantanos, donde sus pociones venenosas lo transformaron. Vigila Land of Trails con un ataque fuerte y tóxico. |  |  |  |  |  |

#### Queen Bee

| Nivel | HP | Daño Máximo | Daño Mínimo | Defensa | Defense Success Rate |
|---|---|---|---|---|---|
| 92 | 34500 | 489 | 540 | 360 | 240 |
| Resucitada por el poder de Erohim, la Queen Bee renació bebiendo la sangre de Bala y de sus víctimas. Ha matado a muchos aventureros y la llaman la madre de los monstruos de Land of Trails. |  |  |  |  |  |

#### Fire Golem

| Nivel | HP | Daño Máximo | Daño Mínimo | Defensa | Defense Success Rate |
|---|---|---|---|---|---|
| 102 | 55000 | 560 | 600 | 550 | 310 |
| Tiene un skill de ataque muy fuerte, Stone Crusher. Su corazón es como un gran horno que quema y arrasa al instante lo que encuentra. Esclaviza a los aventureros que se atreven a entrar en Land of Trials. |  |  |  |  |  |

#### Erohim

| Nivel | HP | Daño Máximo | Daño Mínimo | Defensa | Defense Success Rate |
|---|---|---|---|---|---|
| 128 | 3000000 | 1500 | 2000 | 1000 | 800 |
| Hace mucho, Erohim asesinó a su maestro Bala. Los dioses lo condenaron a quedarse para siempre en Land of Trails, que gobierna desde entonces; con la Joya del Guardián devolvió la vida a todos sus habitantes. Quiere extender su imperio por el continente de MU con su ejército de muertos vivientes. |  |  |  |  |  |

## Chaos Castle (0.90)

Guía del evento en [Chaos Castle]({{< relref "chaos-castle" >}}).

### Entrada

- Con una **Armor of Guardsman**, que venden Thompson the Merchant (puerta sur de Lorencia) y el Wizard de Devias. Con clic derecho se ve cuánto falta y, al abrir, se entra con otro clic derecho. Se va al castillo que toca según el nivel y se paga la entrada. Los PK no pueden entrar.

| Chaos Castle Level | Caracteres Basicos | Magic Gladiator / Dark Lord | Costo de entrada |
|---|---|---|---|
| 1 | 15~49 | 15~29 | 25.000 zen |
| 2 | 50~119 | 30~99 | 80.000 zen |
| 3 | 120~179 | 100~159 | 150.000 zen |
| 4 | 180~239 | 160~219 | 250.000 zen |
| 5 | 240~299 | 220~279 | 400.000 zen |
| 6 | 300~400 | 280~400 | 650.000 zen |

- Abre **6 veces al día** (14:00, 16:00, 18:00, 20:00, 22:00 y 0:00). Dura 10 minutos, con 3 de espera. Se avisa cada minuto desde 5 minutos antes.

### Participantes

Caben 100: como máximo **70 jugadores** y al menos **30 monstruos**, que rellenan las plazas libres. Hacen falta 2 jugadores del mismo rango de nivel; si solo hay 1, se le devuelve la entrada y sale. Todos se ven como guardias, con espada, bastón o ballesta según la clase, pero conservan sus stats. No se permiten mascotas, Dinorant, Uniria ni anillos de transformación.

### Reglas

- Todos contra todos, sin cambiar el modo PvP. Durante la espera se puede andar pero no atacar.
- No hay party, chat, chat de guild, duelos ni tienda personal. El daño entre jugadores se reduce al **50%**. Tu personaje se ve con una sombra más brillante.
- **Puntos:** 2 por monstruo y 1 por jugador. Gana el último en pie; si al acabar quedan 2 o más, gana quien tenga más puntos. Al terminar se vuelve a Devias.
- El mapa se va estrechando al quedar 40, 30 y 20 participantes. Por debajo de 50 se activan las trampas, que hacen el mismo daño sin importar la defensa; los agujeros matan al instante.
- Los monstruos, de 30 a 98 según los jugadores, explotan al morir y empujan y dañan un poco.

### Premio

El 80% de lo recaudado en entradas va a un participante al azar. Cada monstruo suelta una joya al azar, y el ganador se lleva al azar un objeto ancient, una Jewel of Creation o una Jewel of Life.

| Nivel del Chaos Castle | Jewel of Bless | Jewel of Soul |
|---|---|---|
| 1 | 1 | 1 |
| 2 | 1 | 1 |
| 3 | 1 | 1 |
| 4 | 1 | 1 |
| 5 | 1 | 2 |
| 6 | 1 | 2 |

### Monstruos

#### Chaos Castle 1

| Nombre | Level | HP | Daño Mínimo | Daño Máximo | Defensa | Defense Success Rate |
|---|---|---|---|---|---|---|
| Chaos Castle 1 | 30 | 700 | 70 | 90 | 30 | 20 |
| Chaos Castle 2 | 32 | 800 | 80 | 100 | 40 | 30 |

#### Chaos Castle 2

| Nombre | Level | HP | Daño Mínimo | Daño Máximo | Defensa | Defense Success Rate |
|---|---|---|---|---|---|---|
| Chaos Castle 3 | 40 | 1600 | 132 | 135 | 75 | 60 |
| Chaos Castle 4 | 45 | 2700 | 150 | 150 | 90 | 70 |

#### Chaos Castle 3

| Nombre | Level | HP | Daño Mínimo | Daño Máximo | Defensa | Defense Success Rate |
|---|---|---|---|---|---|---|
| Chaos Castle 5 | 54 | 4000 | 168 | 165 | 105 | 80 |
| Chaos Castle 6 | 60 | 5000 | 180 | 180 | 120 | 90 |

#### Chaos Castle 4

| Nombre | Level | HP | Daño Mínimo | Daño Máximo | Defensa | Defense Success Rate |
|---|---|---|---|---|---|---|
| Chaos Castle 7 | 65 | 6500 | 185 | 210 | 145 | 110 |
| Chaos Castle 8 | 68 | 8000 | 205 | 230 | 160 | 120 |

#### Chaos Castle 5

| Nombre | Level | HP | Daño Mínimo | Daño Máximo | Defensa | Defense Success Rate |
|---|---|---|---|---|---|---|
| Chaos Castle 9 | 70 | 10000 | 215 | 240 | 170 | 120 |
| Chaos Castle 10 | 75 | 12500 | 235 | 260 | 190 | 130 |

#### Chaos Castle 6

| Nombre | Level | HP | Daño Mínimo | Daño Máximo | Defensa | Defense Success Rate |
|---|---|---|---|---|---|---|
| Chaos Castle 11 | 76 | 15000 | 255 | 280 | 215 | 140 |
| Chaos Castle 12 | 80 | 18000 | 280 | 300 | 240 | 150 |

## Set Items (0.90)

Los **set items** (los ancient) amplían los objetos normales y excelentes: además de mejores stats base, dan opciones nuevas según cuántas piezas del mismo set se lleven.

- Un set tiene de 3 a 9 piezas entre arma, armadura, anillos y colgantes. Los objetos especiales y de quest no tienen versión de set, y tampoco los Archangel ni las Chaos Weapon.
- Con 2 a 8 piezas del mismo set se activan opciones adicionales, y con el set completo, las opciones de set completo.

Más en [Sets ancient]({{< relref "sets-ancient-guias" >}}).

#### Dark Knight: Leather Warrior (Warrior Morning Star, casco, armadura, pantalones, guantes, botas y Ring of Ice)

| Opción por cada Item | Opciones por Set Completo |
|---|---|
| 2 piezas: Increase Strength +10; 3 piezas: Increase Attack Rate +10; 4 piezas: Increase Maximum AG +20; 5 piezas: Increase AG Value +5; 6 piezas: Increase Defense +20; 7 piezas: Increase Agility +10 | Increase Critical Damage Rate +5% Increase Excellent Damage Rate +5% Increase Strength +25 |

#### Dark Knight: Bronze Hyperion (armadura, pantalones y botas)

| Opción por cada Item | Opciones por Set Completo |
|---|---|
| 2 piezas: Increase Energy +15; 3 piezas: Increase Agility +15 | Increase Skill Damage +20 Increase Maximum Mana +30 |

#### Dark Knight: Scale Eplete (casco, armadura, pantalones, Plate Shield y Pendant of Lightning)

| Opción por cada Item | Opciones por Set Completo |
|---|---|
| 2 piezas: Increase Skill Damage +15; 3 piezas: Increase Attack Rate +50; 4 piezas: Increase Wizardry Damage +5%; 5 piezas: Increase Max. Life +50 | Increase Maximum AG +30 Increase Critical Damage Rate +10% Increase Excellent Damage Rate +10% |

#### Dark Knight: Brass Garuda (armadura, pantalones, guantes, botas y Pendant of Fire)

| Opción por cada Item | Opciones por Set Completo |
|---|---|
| 2 piezas: Increase Maximum AG +30; 3 piezas: Double Damage Rate 5%; 4 piezas: Increase Energy +15; 5 piezas: Increase Max. HP +50 | Increase Skill Damage +25 Increase Wizardry Damage +15% |

#### Dark Knight: Plate Kantata (armadura, guantes, botas, Ring of Wind y Ring of Poison)

| Opción por cada Item | Opciones por Set Completo |
|---|---|
| 2 piezas: Increase Energy +15; 3 piezas: Increase Stamina +30; 4 piezas: Increase Wizardry Damage +10%; 5 piezas: Increase Strength +15 | Increase Skill Damage +25 Increase Excellent Damage Rate +10% Increase Excellent Damage +20 |

#### Dark Knight: Dragon Hyon (Lightning Sword, casco, guantes y botas)

| Opción por cada Item | Opciones por Set Completo |
|---|---|
| 2 piezas: Increase Defense +25; 3 piezas: Double Damage Rate +10%; 4 piezas: Increase Skill Damage +20 | Increase Critical Damage Rate +15% Increase Excellent Damage Rate +15% Increase Critical Damage +20 Increase Excellent Damage +20 |

#### Dark Wizard: Pad Apollo (Skull Staff, casco, armadura, pantalones, guantes, Pendant of Ice y Ring of Magic)

| Opción por cada Item | Opciones por Set Completo |
|---|---|
| 2 piezas: Increase Energy +10; 3 piezas: Increase Wizardry Damage +5%; 4 piezas: Increase Skill Damage +10; 5 piezas: Increase Max. Mana +30; 6 piezas: Increase Max. Life +30; 7 piezas: Increase Max. AG +20 | Increase Critical Damage Rate +10% Increase Excellent Damage Rate +10% Increase Energy +30 |

#### Dark Wizard: Bone Evis (armadura, pantalones, botas y Pendant of Wind)

| Opción por cada Item | Opciones por Set Completo |
|---|---|
| 2 piezas: Skill Damage +15; 3 piezas: Increase Stamina +20; 4 piezas: Increase Wizardry Damage +10% | Double Damage Rate +5% Increase Attack Rate +50 Increase AG Value +5 |

#### Dark Wizard: Sphinx Heras (casco, armadura, pantalones, guantes, botas y Skull Shield)

| Opción por cada Item | Opciones por Set Completo |
|---|---|
| 2 piezas: Increase Strength +15; 3 piezas: Increase Wizardry Damage +10%; 4 piezas: Increase Defense When Using Shield +5%; 5 piezas: Increase Energy +15; 6 piezas: Increase Attack Rate +50 | Increase Critical Damage Rate +10% Increase Excellent Damage Rate +10% Increase Max. Life +50 Increase Max. Mana +50 |

#### Dark Wizard: Legendary Anubis (casco, armadura, guantes y Ring of Fire)

| Opción por cada Item | Opciones por Set Completo |
|---|---|
| 2 piezas: Double Damage Rate +10%; 3 piezas: Increase Max. Mana +50; 4 piezas: Increase Wizardry Damage +10% | Increase Critical Damage Rate +15% Increase Excellent Damage Rate +15% Increase Critical Damage +20 Increase Excellent Damage +20 |

#### Fairy Elf: Vine Ceto (Ceto Rapier, Ring of Earth, casco, pantalones, guantes y botas)

| Opción por cada Item | Opciones por Set Completo |
|---|---|
| 2 piezas: Increase Agility +10; 3 piezas: Increase Max. Life +50; 4 piezas: Increase Defense +20; 5 piezas: Increase Defense When Using Shield +5%; 6 piezas: Increase Energy +10 | Increase Max HP +50 Increase Strength +20 |

#### Fairy Elf: Silk Gaia (Golden Crossbow, casco, armadura, pantalones y guantes)

| Opción por cada Item | Opciones por Set Completo |
|---|---|
| 2 piezas: Increase Skill Damage +10; 3 piezas: Increase Max. Mana +25; 4 piezas: Increase Strength +10; 5 piezas: Double Damage Rate +5% | Increase Agility +30 Increase Excellent Damage Rate +10% Increase Excellent Damage +10 |

#### Fairy Elf: Wind Odin (casco, armadura, pantalones, guantes y botas)

| Opción por cada Item | Opciones por Set Completo |
|---|---|
| 2 piezas: Increase Energy +15; 3 piezas: Increase Max. life +50; 4 piezas: Increase Attack Rate +50; 5 piezas: Agility +30 | Increase Maximum Mana +50 Ignore Enemy's Defense +5% Increase Maximum AG +50 |

#### Fairy Elf: Spirit Argo (armadura, pantalones y guantes)

| Opción por cada Item | Opciones por Set Completo |
|---|---|
| 2 piezas: Increase Max. Damage +20; 3 piezas: Increase Attack Rate +25 | Increase Maximum AG +50 Double Damage Rate +5% |

#### Fairy Elf: Guardian Gywen (Silver Bow, armadura, guantes, botas y Pendant of Ability)

| Opción por cada Item | Opciones por Set Completo |
|---|---|
| 2 piezas: Increase Agility +30; 3 piezas: Increase Min. Damage +20; 4 piezas: Increase Defense +20; 5 piezas: Increase Max. Damage +20 | Increase Critical Damage Rate +15% Increase Excellent Damage Rate +15% Increase Critical Damage +20 Increase Excellent Damage +20 |

#### Magic Gladiator: Atlans Gaion (armadura, pantalones, botas y Pendant of Water)

| Opción por cada Item | Opciones por Set Completo |
|---|---|
| 2 piezas: Ignore Enemy's Defense +5%; 3 piezas: Double Damage Rate +15%; 4 piezas: Skill Damage +15 | Increase Excellent Damage Rate +15% Increase Excellent Damage +30 Increase Wizardry Damage +10% Increase Strength +30 |

### Lista de opciones de set

| Opciones | Disponible para | Clasificacion |
|---|---|---|
| Increase Strength | Todos | Valor |
| Increase Agility | Todos | Valor |
| Increase Energy | Todos | Valor |
| Increase Stamina | Todos | Valor |
| Minimum Increased Attack Damage | Todos | Ataque |
| Maximum Increased Attack Damage | Todos | Ataque |
| Ingrease Wizardry Damage | Dark Wizard, Magic Gladiator | Ataque o Daño |
| Increase Damage | Todos | Daño |
| IncreaseAttack success rate | Todos | Valor |
| Increase Defense | Todos | Valor |
| HP Increase | Todos | Valor |
| Mana Increase | Todos | Valor |
| AG Increase | Todos | Valor |
| AG Increase Value | Todos | Valor |
| Increase Critical Damage Rate | Todos | Daño |
| Increase Critical Damage | Todos | Daño |
| Increase Excellent Damage Rate | Todos | Daño |
| Increase Excellent Damage | Todos | Daño |
| Increase Skill Damage | Todos | Ataque |
| Double Damage Rate | Todos | Daño |
| Ignore Enemy's Defense | Todos | Especial |
| Increase Defense when using Shield | Todos | Ataque |
| Increased damage when Two-Handed Sword | Dark Knigth, Magic Gladiator | Daño |
| Increase Attack Power | Todos | Ataque |
| Ice Attribute Attack | Todos | Daño Propiedad |
| Poison Attribute Attack | Todos | Daño Propiedad |
| Lightning Attribute Attack | Todos | Daño Propiedad |
| Fire Attribute Attack | Todos | Daño Propiedad |
| Earth Attribute Attack | Todos | Daño Propiedad |
| Wind Attribute Attack | Todos | Daño Propiedad |
| Water Attribute Attack | Todos | Daño Propiedad |

## Sistema de guilds (0.90)

Guía en [Guild]({{< relref "guild" >}}).

### Cargos

- El Guild Master puede nombrar un **Assistant Guild Master**, con autoridad parecida a la suya (admitir y expulsar miembros; el acceso al almacén del guild llegaría después), y **Battle Masters**, hasta un 5% de los miembros, que tendrían skills propios más adelante.
- Se crea un guild desde nivel 100 con el **Royal Guard Captain Lorence** de Devias.

### Alianzas

- Se forman con **/Alliance** o desde el menú de comandos. El guild que la lidera y los que se unen necesitan al menos 20 miembros cada uno. Para unirse, su Guild Master usa /Alliance frente al de la alianza.
- El nombre de la alianza sale sobre el del guild, y los aliados se ven en azul.

### Guilds hostiles

- Cada guild puede marcar a otro como hostil (/hostile o menú de comandos). Se pueden atacar en cualquier sitio sin declarar guerra, y el estado no termina hasta que los dos Guild Masters lo cancelen de acuerdo.
- Se ven en rojo en todo el servidor. Los hostiles de tus aliados también cuentan como hostiles en el campo, aunque no salgan en tu ventana de guild.

### Guild War

- Con acuerdo de los dos Guild Masters, pidiéndola con **/Guildwar** nombre del guild. Pueden participar también las alianzas y los hostiles aliados.
- No se puede cazar durante la guerra, y el rival se ve en rojo.
- La ventana del guild tiene páginas de información (con fecha de creación), de miembros y cargos, y de alianza.

Más adelante llegarían skills para el Guild Master, el asistente y el Battle Master.

## Tienda personal (0.90)

Permite vender objetos a otros jugadores mientras cazas o te mueves, solo por Zen. Mientras está abierta, o mientras compras en una, no se puede usar el trade normal. Guía en [Personal Store]({{< relref "personal-store" >}}).

- **Abrir:** desde nivel 6, en cualquier mapa, con el botón *Personal Store* del inventario (junto a *Reparación*), la tecla **S** o el comando /Personal Store. Se pone un nombre, se arrastran los objetos al inventario de la tienda, se fija el precio de cada uno y se pulsa *Abrir*. Hasta entonces sale «En preparación».
- **Abierta:** el nombre se ve en un globo sobre el personaje y se puede hacer de todo. Al volver a abrir la ventana se pueden añadir objetos o cerrar la tienda.
- **Comprar:** con la ventana de comandos (**D**) → *Buy* y clic derecho sobre el vendedor, o con /Buy nombre. Se confirma la compra y el objeto pasa al inventario del comprador.
- **Al salir o cerrar:** los objetos se quedan en la tienda, pero se borran el nombre y los precios. Los nombres muy largos se recortan en el chat.

## Objetos +12 y +13 (0.90)

Los objetos ya se pueden subir a **+12** y **+13**.

#### Armas (espadas, hachas, lanzas, arcos, ballestas y bastones)

| Nivel | Daño Magico | Ataque Mínimo | Ataque Máximo | Fuerza Requerida | Agilidad Requerida | Fuerza | Agilidad | Durabilidad | Velocidad de Ataque |
|---|---|---|---|---|---|---|---|---|---|
| +12 | +6 aumento |  |  | Cambio Oficial Ninguno |  |  |  | +5 Aumento | Sin Cambios |
| +13 | +7 aumento |  |  | Cambio Oficial Ninguno |  |  |  | +6 Aumento | Sin Cambios |

Daño mágico del bastón: *(valor base / 2) + (nivel del objeto × 2)* %.

#### Escudos

| Nivel | Defensa | Success Defensa Rate | Durabilidad |
|---|---|---|---|
| +12 | +1 | +6 aumento | +5 Aumento |
| +13 | +1 | +7 aumento | +6 Aumento |

#### Armaduras (casco, armadura, pantalones, guantes y botas)

| Nivel | Defensa | Durabilidad |
|---|---|---|
| +12 | +6 aumento | +5 Aumento |
| +13 | +7 aumento | +6 Aumento |

**Combinación general en el Chaos Goblin** (si falla, el objeto se destruye):

| Nivel | Materiales de Combinación | Probabilidad de Exito | Fallo | Exito |
|---|---|---|---|---|
| +12 | Item +11 3 Jewel of Bless 3 Jewel of Soul 6.000.000 de Zen | 45% | Extincion | Creación |
| +13 | Item +12 4 Jewel of Bless 4 Jewel of Soul 8.000.000 de Zen | 45% | Extincion | Creación |

### Pociones +1

Apple +1 y pociones de vida y maná +1, pequeñas, medianas y grandes. Curan lo mismo que las normales, algo más rápido. Las venden el Wandering Merchant en Lorencia, Wizard Izabel en Devias y Elf Lala en Noria.

| Tipo | Precio de Venta en (Zen) |
|---|---|
| Apple +1 | 40 |
| Small Potion +1 | 160 |
| Intermediate Potion +1 | 660 |
| Large Potion +1 | 1500 |

## Cambios en Blood Castle y Devil Square (0.90)

### Devil Square

Las reglas no cambian, pero sí la probabilidad de las combinaciones, la experiencia y las recompensas. Los niveles pasan de 4 a **6**, y los materiales +1 y +2 del ticket se compran al **Craftsman** de Noria.

| Niveles | Personajes Regulares | Personajes Avanzados | Articulos para crear el Ticket al Devil Square | Probabilidad de exito |
|---|---|---|---|---|
| 1 | 15 ~ 130 | 10 ~ 110 | Devil Key (+1) + Devil Eye (+1) + Jewel of Chaos + 100.000 Zen | 75% |
| 2 | 131 ~ 180 | 111 ~ 160 | Devil Key (+2) + Devil Eye (+2) + Jewel of Chaos + 200.000 Zen | 70% |
| 3 | 181 ~ 230 | 161 ~ 210 | Devil Key (+3) + Devil Eye (+3) + Jewel of Chaos + 400.000 Zen | 65% |
| 4 | 231 ~ 280 | 211 ~ 260 | Devil Key (+4) + Devil Eye (+4) + Jewel of Chaos + 700.000 Zen | 60% |
| 5 | 281 ~ 330 | 261 ~ 310 | Devil Key (+5) + Devil Eye (+5) + Jewel of Chaos + 1.100.000 Zen | 55% |
| 6 | 331 ~ 400 | 311 ~ 400 | Devil Key (+6) + Devil Eye (+6) + Jewel of Chaos + 1.600.000 Zen | 50% |

**Dónde caen los materiales:**

| Articulo | Item Drop | Monstruos | Mapa |
|---|---|---|---|
| Devil Key (+1), Devil Eye (+1) | Nivel 3 | Goblin o Superior | Todos |
| Devil Key (+2), Devil Eye (+2) | Nivel 36 | Elite Yeti o Superior | Todos |
| Devil Key (+3), Devil Eye (+3) | Nivel 47 | Shadow o Superior | Todos |
| Devil Key (+4), Devil Eye (+4) | Nivel 60 | Devil o Superior | Todos |
| Devil Key (+5), Devil Eye (+5) | Nivel 70 | Lizard King o Superior | Todos |
| Devil Key (+6), Devil Eye (+7) | Nivel 80 | Iron Wheel o Superior | Todos |

### Blood Castle

- Para completar la quest hay que llevar el objeto al Archangel, y **todos los supervivientes del party** tienen que hablar con él.
- Recompensa nueva para el Dark Lord: el **Archangel Absolute Scepter**.
- Puntos extra según cuántos miembros del party sobreviven:

| Personajes sobrevivientes | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Puntos adicionales del Evento | 5 | 10 | 15 | 20 | 30 |

- La puntuación final ya no suma todas las partidas: cuenta la mejor de cada día, y si hay dos iguales, solo una.

## Mejoras del juego (0.90)

### Paquetes de joyas

El NPC **Lahap**, en Devias (191, 17), junta **Jewel of Bless** y **Jewel of Soul** en paquetes de 10, 20 o 30, que ocupan un solo hueco y se ven como +1, +2 y +3. Cobra Zen por juntarlas y 1.000.000 por separarlas. Los paquetes no sirven para mejorar objetos: hay que deshacerlos antes. No funciona si faltan joyas, Zen o espacio en el inventario.

Según la fuente, Lahap era aprendiz de magia negra, pero le interesaba más la alquimia. Buscando cómo crear una piedra capaz de contener tanto maná como la que usó Etramu para sellar a Kundun, descubrió por casualidad cómo condensar el poder de varias joyas en una.

| Un paquete de 10 Jewel of Bless aparece como Jewel of Bless +1 | Un paquete de 20 Jewel of Bless aparece como Jewel of Bless +2 |
|---|---|
| Un paquete de 30 Jewel of Bless aparece como Jewel of Bless +3 | Paquetes de Jewels en el inventario |

### Lord Mix

Combinación exclusiva del señor del castillo (el Guild Master de la alianza ganadora), en el NPC **Senior**, una vez al día; el contador se reinicia con el mantenimiento. Pide 30 Jewel of Guardian + 30 Jewel of Bless +3 + 30 Jewel of Soul +3 + 1.000.000.000 de Zen, y siempre da un objeto al azar: uno que no cae de monstruos, uno excelente o uno normal.

### Land of Trials ampliado

El mapa crece unas 2,5 veces. Los monstruos aparecen por zonas: Axe Warrior; Lizard Warrior; Poison Golem y Queen Bee; Queen Bee y Fire Golem; Axe Warrior y Lizard Warrior; Lizard Warrior; Poison Golem y Queen Bee; y Fire Golem, Queen Bee y Erohim.

### Ayuda para personajes de nivel bajo

- Los monstruos de nivel inferior a 40 (hasta la Hell Spider) sueltan más objetos y con más opciones.
- Las Apple y Apple +1 curan al instante.
- Tras 10 segundos sin atacar ni recibir golpes se recupera HP, maná y AG, más deprisa cuanto más tiempo pasa:

| Unidad | Aumento Valores (HP, Mana, AG) |
|---|---|
| 10 Segundos | Aumenta 1 por Segundo |
| 20 Segundos | Aumenta 5 por Segundo |
| 30 Segundos | Aumenta 10 por Segundo |

- Cada clase empieza con equipo de inicio, que no se puede vender, intercambiar ni mejorar:

| Clase | Weapon | Set |
|---|---|---|
| Dark Knight | (Equipo de Inicio) Small Axe | (Equipo de Inicio) Set Leather |
| Elf | (Equipo de Inicio) Single Bow | (Equipo de Inicio) Set Vine |
| Dark Wizard | (Equipo de Inicio) Skull Staff | (Equipo de Inicio) Set Pad |

- Hasta nivel 100, el NPC **Shadow Phantom** mejora la defensa durante 30 minutos, más cuanto más fuerte es el personaje. Se pierde al morir o reconectar.

| Mapa | Coordenadas |
|---|---|
| Noria | (167, 118) |
| Lorencia | (143, 128) |

- El nombre del mapa se ve arriba en el centro de la pantalla.

## Nuevo mapa: Kalima (0.90)

**Kalima**, el templo submarino perdido, es el noveno mapa, después de Icarus. Trae objetos mejores y la aparición de **Kundun**, el jefe definitivo del continente. A diferencia de otros mapas, tiene **6 niveles** y cada personaje entra en el que le toca. Guía en [Kalima]({{< relref "kalima" >}}).

| Nivel | Personaje Regulares | Personajes Avanzados |
|---|---|---|
| 1 | 15 ~ 49 | 15 ~ 29 |
| 2 | 50 ~ 119 | 30 ~ 99 |
| 3 | 120 ~ 179 | 100 ~ 159 |
| 4 | 180 ~ 239 | 160 ~ 219 |
| 5 | 240 ~ 299 | 220 ~ 279 |
| 6 | 300 ~ 400 | 280 ~ 400 |

### Cómo se entra

No se puede usar el comando de movimiento. Se juntan 10 **Symbol of Kundun** del nivel correspondiente para crear un **Lost Map**, y al tirarlo al suelo se abre la **Magic Stone**, la entrada, al nivel de quien lo tiró. Solo entra su party, y solo los miembros con el nivel adecuado.

### Monstruos

La fuente los compara con los de Icarus, cuyos valores bajaron con este parche:

| Icarus | Nivel | HP | Ataque Máximo | Defensa |
|---|---|---|---|---|
| Queen Rainer | 82 | 19000 | 350 | 230 |
| Drakan | 86 | 29000 | 480 | 305 |
| Alpha Crust | 92 | 34500 | 540 | 360 |
| Panthom Knight | 96 | 41000 | 620 | 425 |
| Great Drakan | 100 | 50000 | 740 | 495 |
| Phoenix of Darkness | 108 | 95000 | 1000 | 600 |
| kalima 6 | Nivel | HP | Ataque Máximo | Defensa |
| Aegis | 104 | 62000 | 705 | 540 |
| Bloody Soldier | 107 | 66500 | 745 | 555 |
| Death Angel | 110 | 73000 | 801 | 585 |
| Lord Centurion | 117 | 88000 | 930 | 670 |
| Death Centurion | 122 | 98500 | 1017 | 740 |
| Schriker | 128 | 135000 | 1120 | 830 |
| Kundun | 140 | 500000 | 1500 | 1000 |

- El Aegis, el monstruo más débil de Kalima 6, ya supera de largo al Great Drakan de Icarus.
- El Aegis ataca cuerpo a cuerpo y no lo hace mientras se acerca, así que es fácil mantener la distancia.
- Más adentro, Bloody Soldier y Death Angel atacan con magia a media distancia, y el Death Centurion usa Rageful Blow.
- Schriker, el último guardián antes de Kundun, combina ataques físicos fuertes con magia, y ataca en grupo y a distancia. Sin un buen party, con Dark Lord incluido, no se puede cazar con seguridad.

### Kundun

Aparece **dos veces al día**. Sus skills, que comparten los jefes de Kalima 1 a 6:

1. **Reducción de defensa:** −10% durante 5 segundos.
2. **Inmunidad** a ataques físicos o mágicos mientras dura.
3. **Invocación** de **Lord Centurion**, también muy fuerte.
4. **Veneno** durante un tiempo.

Sets nuevos de Kalima: Great Dragon, Dark Soul, Red Spirit, Hurricane y Dark Master.

## Fuentes

- [Guía Mu Online · Personaje Dark Lord (0.90)](https://www.guiamuonline.com/099/dark-lord-099)
- [Guía Mu Online · Castle Siege (0.90)](https://www.guiamuonline.com/099/castle-siege-099)
- [Guía Mu Online · Chaos Castle (0.90)](https://www.guiamuonline.com/099/chaos-castle-099)
- [Guía Mu Online · Set Item (0.90)](https://www.guiamuonline.com/099/set-item-099)
- [Guía Mu Online · Actualizacion del Sistema Guild (0.90)](https://www.guiamuonline.com/099/actualizacion-del-sistema-guild-099)
- [Guía Mu Online · Actualizacion Personal Store (0.90)](https://www.guiamuonline.com/099/actualizacion-del-personal-store-099)
- [Guía Mu Online · Items +12 y +13 (0.90)](https://www.guiamuonline.com/099/items-12-y-13-099)
- [Guía Mu Online · Cambios en el Blood Castle y Devil Square (0.90)](https://www.guiamuonline.com/099/cambios-en-el-devil-square-y-blood-castle-099)
- [Guía Mu Online · Mejoras del Juego (0.90)](https://www.guiamuonline.com/099/mejoras-del-juego-099)
- [Guía Mu Online · Mapa Kalima (0.90)](https://www.guiamuonline.com/099/mapa-kalima-099)
