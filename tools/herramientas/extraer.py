#!/usr/bin/env python3
"""Genera los datos de las herramientas interactivas a partir de las guías.

Lee las tablas Markdown de content/ y escribe JSON en data/herramientas/,
que Hugo inserta en las páginas de content/herramientas/.

Uso (desde la raíz del proyecto):  python3 tools/herramientas/extraer.py
Hay que volver a ejecutarlo cuando cambien las tablas de origen.
"""
import json
import re
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[2]
CONTENT = RAIZ / "content"
SALIDA = RAIZ / "data" / "herramientas"

SHORTCODE = re.compile(r"\{\{<.*?>\}\}")
LINK = re.compile(r"\[([^\]]+)\]\([^)]+\)")


def limpia(celda):
    celda = SHORTCODE.sub("", celda)
    celda = LINK.sub(r"\1", celda)
    return celda.replace("**", "").replace("`", "").strip()


def front_matter(texto):
    """Devuelve (dict simple del front matter, cuerpo). Solo lo que necesitamos."""
    if not texto.startswith("---"):
        return {}, texto
    fin = texto.index("\n---", 3)
    fm, cuerpo = texto[3:fin], texto[fin + 4:]
    datos = {}
    m = re.search(r'^title:\s*"?(.*?)"?\s*$', fm, re.M)
    if m:
        datos["title"] = m.group(1)
    m = re.search(r"^locations:\s*\n((?:\s+-.*\n?)+)", fm, re.M)
    if m:
        datos["locations"] = [l.strip()[1:].strip().strip('"') for l in m.group(1).splitlines() if l.strip()]
    return datos, cuerpo


def tablas(cuerpo):
    """Recorre el cuerpo y devuelve (h2, h3, cabeceras, filas) por cada tabla."""
    h2 = h3 = ""
    lineas = cuerpo.splitlines()
    i = 0
    while i < len(lineas):
        l = lineas[i]
        if l.startswith("## "):
            h2, h3 = limpia(l[3:]), ""
        elif l.startswith("### "):
            h3 = limpia(l[4:])
        elif l.startswith("|") and i + 1 < len(lineas) and re.match(r"^\|[\s:|-]+\|$", lineas[i + 1].strip()):
            cab = [limpia(c) for c in l.strip().strip("|").split("|")]
            filas = []
            i += 2
            while i < len(lineas) and lineas[i].startswith("|"):
                celdas = [limpia(c) for c in lineas[i].strip().strip("|").split("|")]
                if len(celdas) == len(cab):
                    filas.append(celdas)
                i += 1
            yield h2, h3, cab, filas
            continue
        i += 1


def numero(texto):
    """'4.801.000' -> 4801000; '23.200 – 24.550' -> 23200 (el primero). None si no hay."""
    m = re.search(r"\d[\d.]*", texto or "")
    if not m:
        return None
    try:
        return int(m.group(0).replace(".", ""))
    except ValueError:
        return None


def guia(ruta):
    return "/" + ruta.relative_to(CONTENT).with_suffix("").as_posix() + "/"


# --- Monstruos --------------------------------------------------------------
def monstruos():
    salida = []
    for ruta in sorted((CONTENT / "monstruos").glob("*.md")):
        if ruta.name == "_index.md":
            continue
        fm, cuerpo = front_matter(ruta.read_text(encoding="utf-8"))
        titulo = fm.get("title", ruta.stem)
        mapa = (fm.get("locations") or [re.sub(r"^Monstruos de ", "", titulo)])[0]
        for h2, h3, cab, filas in tablas(cuerpo):
            if "Nivel" not in cab or "Vida" not in cab:
                continue
            for fila in filas:
                d = dict(zip(cab, fila))
                primera = cab[0]
                if primera.startswith("Monstruo"):
                    nombre = fila[0]
                elif h3:
                    nombre = f"{h3} ({primera} {fila[0]})"
                else:
                    continue
                nivel = numero(d.get("Nivel"))
                if nivel is None:
                    continue
                salida.append({
                    "n": nombre,
                    "m": mapa,
                    "lv": nivel,
                    "hp": numero(d.get("Vida")),
                    "dmg": d.get("Daño", ""),
                    "def": numero(d.get("Defensa")),
                    "el": d.get("Daño elemental") or d.get("Daño elemental máx.") or "",
                    "u": guia(ruta),
                })
    # Monstruos que solo están en la guía de mapas de alto nivel (sobre todo los élite)
    # Se compara por nivel y vida: los nombres cambian de grafía entre páginas (Megacrust / Mega Crust)
    vistos = {(x["lv"], x["hp"]) for x in salida if x["hp"]}
    ruta = CONTENT / "mapas" / "mapas-alto-nivel.md"
    _, cuerpo = front_matter(ruta.read_text(encoding="utf-8"))
    for h2, h3, cab, filas in tablas(cuerpo):
        if cab[:3] != ["Monstruo", "Nivel", "Vida"]:
            continue
        for fila in filas:
            d = dict(zip(cab, fila))
            if (numero(d.get("Nivel")), numero(d.get("Vida"))) in vistos:
                continue
            ancla = re.sub(r"[^a-z0-9]+", "-", h2.lower()).strip("-")
            salida.append({"n": fila[0], "m": h2, "lv": numero(d.get("Nivel")), "hp": numero(d.get("Vida")),
                           "dmg": d.get("Daño", ""), "def": numero(d.get("Defensa")),
                           "el": d.get("Daño elemental", ""), "u": guia(ruta) + "#" + ancla})
    return salida


# --- Items --------------------------------------------------------------------
def items():
    salida = []
    for ruta in sorted((CONTENT / "items").glob("catalogo-*.md")):
        fm, cuerpo = front_matter(ruta.read_text(encoding="utf-8"))
        catalogo = re.sub(r"^Catálogo de ", "", fm.get("title", ruta.stem))
        for h2, h3, cab, filas in tablas(cuerpo):
            if len(cab) < 2 or h2 in ("Fuentes", "Nombres oficiales por clase"):
                continue
            for fila in filas:
                if not fila[0] or fila[0] in ("—", "-"):
                    continue
                datos = [[c, v] for c, v in zip(cab[1:], fila[1:]) if v and v not in ("—", "-")]
                salida.append({
                    "n": fila[0],
                    "c": catalogo,
                    "s": " · ".join(x for x in (h2, h3) if x),
                    "d": datos,
                    "u": guia(ruta),
                })
    return salida


# --- Experiencia ---------------------------------------------------------------
def experiencia():
    def leer(nombre, col):
        ruta = CONTENT / "como-jugar" / nombre
        _, cuerpo = front_matter(ruta.read_text(encoding="utf-8"))
        tabla = {}
        for h2, _, cab, filas in tablas(cuerpo):
            if h2 != "Tabla completa":
                continue
            for fila in filas:
                d = dict(zip(cab, fila))
                nivel, total = numero(d.get(col)), numero(d.get("Experiencia acumulada"))
                if nivel is not None and total is not None:
                    tabla[nivel] = total
        return [tabla[k] for k in sorted(tabla)], min(tabla), max(tabla)

    normal, n0, n1 = leer("tabla-de-experiencia-normal.md", "Nivel")
    master, m0, m1 = leer("tabla-de-experiencia-master-level.md", "Nivel Master")
    return {"normal": {"desde": n0, "hasta": n1, "acum": normal},
            "master": {"desde": m0, "hasta": m1, "acum": master}}


# --- Sets ancient ----------------------------------------------------------------
def sets():
    ruta = CONTENT / "items" / "sets-ancient-guias.md"
    _, cuerpo = front_matter(ruta.read_text(encoding="utf-8"))
    salida, actual = [], None
    for linea in cuerpo.splitlines():
        m = re.match(r"^## Set (.+)$", linea)
        if m:
            actual = {"n": limpia(m.group(1)), "cl": "", "p": [], "b": []}
            salida.append(actual)
            continue
        if actual is None:
            continue
        m = re.match(r"^\*\*Clase:\*\*\s*(.+)$", linea)
        if m:
            actual["cl"] = limpia(m.group(1))
            continue
        if linea.startswith("|") and not re.match(r"^\|[\s:|-]+\|$", linea.strip()):
            celdas = [limpia(c) for c in linea.strip().strip("|").split("|")]
            if len(celdas) != 2 or celdas[0] in ("Pieza", "Piezas"):
                continue
            if re.match(r"^(\d+|Set completo)$", celdas[0]):
                actual["b"].append(celdas)
            else:
                actual["p"].append(celdas)
    return [s for s in salida if s["p"] or s["b"]]


# --- Especialización de stats -------------------------------------------------------
def especializacion():
    ruta = CONTENT / "sistemas" / "especializacion-de-stats.md"
    _, cuerpo = front_matter(ruta.read_text(encoding="utf-8"))
    tramos, efectos, formulas = {}, [], {}
    for h2, h3, cab, filas in tablas(cuerpo):
        if cab[:3] == ["Tramo", "Puntos del stat", "Bonus"]:
            tramos["Normales"] = [fila[1] for fila in filas]
        elif cab[0] == "Tramo" and len(cab) == 3:
            tramos[cab[1].split(" (")[0]] = [fila[1] for fila in filas]
            tramos[cab[2].split(" (")[0]] = [fila[2] for fila in filas]
        elif cab == ["Clase", "Efecto", "Stat", "Tramos"]:
            efectos = [dict(zip(["clase", "efecto", "stat", "tramos"], f)) for f in filas]
        elif cab == ["Skill", "Fórmula"] and h3:
            formulas[h3] = filas

    def limites(rangos):  # "1.501 – 2.000" -> [1501, 2000]
        return [[numero(x) for x in r.split("–")] for r in rangos]

    return {
        "tramos": {k: limites(v) for k, v in tramos.items()},
        "bonus": [[0, 10], [10, 30], [30, 45]],
        "efectos": efectos,
        "formulas": formulas,
    }


# --- Drops -----------------------------------------------------------------------
def drops():
    """Índice inverso de las páginas de item-drop: objeto -> dónde cae.
    Formato compacto: fuentes [mapa, url, sección], monstruos [nombre],
    objetos {nombre: [[fuente, monstruo, nivel o -1], ...]}."""
    fuentes, idx_f, mons, idx_m, objetos = [], {}, [], {}, {}
    for ruta in sorted((CONTENT / "item-drop").glob("drop-*.md")):
        fm, cuerpo = front_matter(ruta.read_text(encoding="utf-8"))
        mapa = re.sub(r"^Drop de(l)? ", "", fm.get("title", ruta.stem))
        h2 = h4 = ""
        for linea in cuerpo.splitlines():
            if linea.startswith("## "):
                h2, h4 = limpia(linea[3:]), ""
            elif linea.startswith("#### "):
                h4 = limpia(linea[5:])
            elif linea.startswith("| ") and h4 and h2 != "Fuentes" and not linea.startswith("|---"):
                celdas = [limpia(c) for c in linea.strip().strip("|").split("|")]
                if len(celdas) < 2 or celdas[0] in ("Items", "Tipo", "Set"):
                    continue
                clave = (mapa, h2)
                if clave not in idx_f:
                    idx_f[clave] = len(fuentes)
                    fuentes.append([mapa, guia(ruta), h2])
                if h4 not in idx_m:
                    idx_m[h4] = len(mons)
                    mons.append(h4)
                for obj in celdas[1].split(","):
                    obj = obj.strip()
                    if not obj:
                        continue
                    m = re.match(r"^\+(\d+)\s+(.+)$", obj)
                    nombre, nivel = (m.group(2), int(m.group(1))) if m else (obj, -1)
                    entrada = [idx_f[clave], idx_m[h4], nivel]
                    lista = objetos.setdefault(nombre, [])
                    if entrada not in lista:
                        lista.append(entrada)
    return {"f": fuentes, "m": mons, "o": objetos}


# --- Clases (calculadora de stats) -----------------------------------------------------
def clases():
    salida = []
    for ruta in sorted((CONTENT / "personajes").glob("*.md")):
        fm, cuerpo = front_matter(ruta.read_text(encoding="utf-8"))
        for h2, h3, cab, filas in tablas(cuerpo):
            if h3 != "Estadísticas iniciales" or cab != ["Dato", "Valor"]:
                continue
            d = {k: v for k, v in filas}
            def num(k):
                v = d.get(k)
                return None if v is None else float(v.replace(",", "."))
            stats = [k for k in ("Fuerza", "Agilidad", "Vitalidad", "Energía", "Comando") if k in d]
            principal = re.search(r"\| Puntos por nivel \| (.+?) \|", cuerpo).group(1)
            salida.append({
                "n": fm.get("title", ruta.stem).split(" (")[0], "u": guia(ruta),
                "pp": int(num("Puntos por nivel")), "q2": "6 tras la 2.ª quest" in principal,
                "s": {k: int(num(k)) for k in stats},
                "hp": [num("Vida inicial"), num("Vida por nivel"), num("Vida por punto de Vitalidad")],
                "mp": [num("Maná inicial"), num("Maná por nivel"), num("Maná por punto de Energía")],
            })
    return salida


# --- Mejora de objetos --------------------------------------------------------------
def mejora():
    ruta = CONTENT / "como-jugar" / "subir-nivel-de-los-articulos.md"
    _, cuerpo = front_matter(ruta.read_text(encoding="utf-8"))
    goblin = []
    for h2, h3, cab, filas in tablas(cuerpo):
        if cab[:2] == ["Subida", "Normal"]:
            for f in filas:
                hasta = int(re.findall(r"\+(\d+)", f[0])[-1])
                mat = f[4]
                goblin.append({"a": hasta, "p": [numero(f[1]), numero(f[2]), numero(f[3])],
                               "bless": int(re.search(r"(\d+) Bless", mat).group(1)),
                               "soul": int(re.search(r"(\d+) Soul", mat).group(1)),
                               "chaos": int(re.search(r"(\d+) Chaos", mat).group(1)),
                               "zen": numero(re.search(r"([\d.]+) de zen", mat).group(1))})
    ruta2 = CONTENT / "sistemas" / "mejora-de-objetos.md"
    _, cuerpo2 = front_matter(ruta2.read_text(encoding="utf-8"))
    zen21 = {}
    for h2, h3, cab, filas in tablas(cuerpo2):
        if cab == ["Nivel", "Zen", "Nivel", "Zen"]:
            for f in filas:
                for a, b in ((f[0], f[1]), (f[2], f[3])):
                    if a:
                        zen21[int(a.strip("+"))] = numero(b)
    # +0 a +9, de las mismas guías: Bless 100 % hasta +6 (mejora-de-objetos);
    # Soul 50 % hasta +9; al fallar baja 1 hasta +7 y vuelve a +0 en +8 y +9 (subir-nivel-de-los-articulos).
    bajo = [{"a": a, "j": "Bless" if a <= 6 else "Soul", "p": 100 if a <= 6 else 50,
             "falla": "nada" if a <= 6 else ("baja" if a <= 7 else "cero")} for a in range(1, 10)]
    return {"bajo": bajo, "goblin": goblin, "zen21": zen21}


# --- Alas ---------------------------------------------------------------------------
def alas():
    ruta = CONTENT / "items" / "catalogo-alas-y-capas.md"
    _, cuerpo = front_matter(ruta.read_text(encoding="utf-8"))

    def formula(txt):
        """'20 + N × 3 (A)' -> [20, 3, 'A']; '32 % + N' -> [32, 1, '']; '100' -> [100, 0, '']."""
        t = txt.replace("%", "").strip()
        if t in ("—", ""):
            return None
        tipo = re.search(r"\((A|B)\)", t)
        m = re.match(r"^(\d+)\s*(?:\+\s*N(?:\s*×\s*(\d+))?)?", t)
        if not m:
            return None
        k = 0 if "N" not in t.split("(")[0] else int(m.group(2) or 1)
        return [int(m.group(1)), k, tipo.group(1) if tipo else ""]

    salida = []
    for h2, h3, cab, filas in tablas(cuerpo):
        if cab[:3] != ["Ala o capa", "Nivel requerido", "Usado por"] and cab[:3] != ["Ala", "Nivel requerido", "Usado por"]:
            continue
        for f in filas:
            salida.append({"n": f[0], "lv": f[1], "cl": f[2], "g": h2.split(":")[0],
                           "def": formula(f[3]), "inc": formula(f[4]), "abs": formula(f[5]),
                           "nota": f[3] if "(" in f[3] and "(A)" not in f[3] and "(B)" not in f[3] else ""})
    return {"alas": salida, "extra": {"A": [4, 5, 6, 7, 8, 9], "B": [5, 6, 7, 8, 9, 10]},
            "cuarto": {"def": 140, "inc": 55, "abs": 43, "atk": 100}}


# --- Sets de alto nivel ---------------------------------------------------------------
def sets_altos():
    cab_ok = ["Set", "2 piezas", "3 piezas", "Bono de set completo"]
    salida = []
    for ruta in sorted((CONTENT / "items").glob("set-*.md")):
        fm, cuerpo = front_matter(ruta.read_text(encoding="utf-8"))
        familia = fm.get("title", "").replace("Set ", "").replace(" Ancient", "")
        for h2, h3, cab, filas in tablas(cuerpo):
            if cab != cab_ok:
                continue
            for f in filas:
                salida.append({"n": f[0], "cl": "", "g": familia, "u": guia(ruta), "p": [],
                               "b": [["2", f[1]], ["3", f[2]], ["Set completo", f[3]]]})
    return salida


# --- Horario de eventos -------------------------------------------------------------
def horarios():
    """Copiado a mano de la sección «Horarios» de cada página de eventos (hora del servidor,
    salvo los marcados utc). d = duración en minutos; dias = días de la semana (0 = domingo)."""
    def ev(n, u, horas, d=15, dias=None, utc=False, nota=""):
        return {"n": n, "u": f"/eventos/{u}/", "h": horas, "d": d, "dias": dias, "utc": utc, "nota": nota}
    return [
        ev("Chaos Castle", "chaos-castle", ["1:00", "15:00", "17:00", "19:00", "21:00", "23:00"]),
        ev("Devil Square", "devil-square", ["0:20", "0:50", "1:20", "1:50", "2:20", "2:50", "3:20", "3:50", "5:20", "7:20",
                                           "9:20", "11:20", "13:20", "15:20", "17:20", "19:20", "21:20", "21:50", "22:20",
                                           "22:50", "23:20", "23:50"]),
        ev("Illusion Temple", "illusion-temple", ["21:00"], d=22),
        ev("Doppelganger", "doppelganger", ["22:30"]),
        ev("Boss Battle Together", "boss-battle-together", ["20:00"], d=5, nota="Entrada de 19:55 a 20:00"),
        ev("Protector of Acheron", "protector-of-acheron", ["12:00"], dias=[0, 1, 2, 4, 5, 6], nota="No hay los miércoles (Arka War)"),
        ev("Chaos Castle (Battle Core)", "battle-core", ["20:30", "22:00"]),
        ev("Tormented Square", "tormented-square", ["21:00", "22:30"], utc=True),
        ev("Invasión de pollos", "invasiones", ["11:00", "14:00", "18:00", "19:00", "21:00"]),
        ev("Crywolf", "crywolf", ["21:30"], d=30, dias=[3], nota="Aviso a las 21:24"),
        ev("Arka War", "arka-war", ["22:00"], d=58, dias=[3], nota="Inscripciones de 22:00 a 22:23; batalla hasta 22:58"),
    ]


# --- Opciones Socket y Harmony ---------------------------------------------------------
def opciones():
    soc_ruta = CONTENT / "como-jugar" / "todo-sobre-las-opciones-socket.md"
    _, cuerpo = front_matter(soc_ruta.read_text(encoding="utf-8"))
    esferas, bonus, paquete = {}, [], []
    for h2, h3, cab, filas in tablas(cuerpo):
        if cab[:2] == ["Opción", "Nv 1"] and h3:
            esferas[h3] = {"g": "arma" if "armas" in h2 else "armadura", "o": [[f[0], f[1:6]] for f in filas]}
        elif cab[:2] == ["Objeto", "Ranura 1"]:
            bonus = filas
        elif cab[:1] == ["Fire"]:
            paquete = [dict(zip(cab, f)) for f in filas]
    har_ruta = CONTENT / "como-jugar" / "todo-sobre-las-opciones-jewel-of-harmony.md"
    _, cuerpo = front_matter(har_ruta.read_text(encoding="utf-8"))
    harmony = {}
    for h2, h3, cab, filas in tablas(cuerpo):
        if cab[:2] == ["Opción", "+0"]:
            harmony[h2] = [[f[0], f[1:17]] for f in filas]
    return {"esferas": esferas, "bonus": bonus, "paquete": paquete, "harmony": harmony,
            "u": {"socket": guia(soc_ruta), "harmony": guia(har_ruta)}}


# --- Armas (comparador) -------------------------------------------------------------
def armas():
    """Une las tablas de armas que dan daño y requisitos (familias de alto nivel, Imperial,
    espadas del Slayer y martillos del Crusader)."""
    fuentes = [
        ("items/armas-apocalypse.md", "Apocalypse"), ("items/armas-bloodangel.md", "Bloodangel"),
        ("items/armas-blue-eye.md", "Blue Eye"), ("items/armas-darkangel.md", "Darkangel"),
        ("items/como-crear-items.md", None), ("items/legendaria-2-imperial.md", "Imperial (2.ª Legendaria)"),
        ("items/slayer-equipo.md", "Slayer"), ("items/slayer-angel-sets.md", "Slayer (Angel)"),
        ("personajes/crusader.md", "Crusader"),
    ]
    def col(cab, *claves):
        for i, c in enumerate(cab):
            if any(c.lower().startswith(k) for k in claves):
                return i
        return None
    salida, vistos = [], set()
    for rel, familia in fuentes:
        ruta = CONTENT / rel
        _, cuerpo = front_matter(ruta.read_text(encoding="utf-8"))
        for h2, h3, cab, filas in tablas(cuerpo):
            i_n = col(cab, "arma", "nombre", "martillo")
            i_d = col(cab, "daño mín", "daño de ataque", "daño", "ataque mín", "ataque")
            if i_n is None or i_d is None or col(cab, "fuerza", "stats") is None:
                continue
            if rel.endswith("como-crear-items.md") and not h2.startswith(("Armas de Season", "Blessed Divine")):
                continue
            i_c, i_t = col(cab, "clase"), col(cab, "tipo")
            i_v = col(cab, "vel")
            i_f, i_a, i_e, i_s = col(cab, "fuerza"), col(cab, "agilidad", "destreza"), col(cab, "energ"), col(cab, "stats")
            i_m = col(cab, "daño de hechicería", "wizardry", "magia", "poder")
            i_max = col(cab, "ataque máx")
            for f in filas:
                nombre = f[i_n]
                if (nombre, familia or h3) in vistos or nombre in ("Arma", "—"):
                    continue
                vistos.add((nombre, familia or h3))
                dano = f[i_d] + (" – " + f[i_max] if i_max is not None and i_max != i_d else "")
                req = f[i_s] if i_s is not None else ", ".join(
                    x for x in [f"Fuerza {f[i_f]}" if i_f is not None and f[i_f] not in ("", "—", "–") else "",
                                f"Agilidad {f[i_a]}" if i_a is not None and f[i_a] not in ("", "—", "–") else "",
                                f"Energía {f[i_e]}" if i_e is not None and f[i_e] not in ("", "—", "–") else ""] if x)
                grupo = familia or ("Blessed Divine of Archangel" if h3 == "Las armas" else h3)
                vel = f[i_v] if i_v is not None else ("40" if familia == "Crusader" else "")
                salida.append({"n": nombre, "g": grupo, "cl": f[i_c] if i_c is not None else (f[i_t] if i_t is not None else ("Crusader" if familia == "Crusader" else "")),
                               "d": dano, "m": ("" if i_m is None or f[i_m] in ("–", "—") else (("Combate " if cab[i_m].startswith("Poder de combate") else "") + f[i_m])), "v": vel,
                               "r": req, "u": guia(ruta), "max": numero((dano.split("–")[-1]) if "–" in dano else dano)})
    return salida


def main():
    SALIDA.mkdir(parents=True, exist_ok=True)
    datos = {
        "monstruos": monstruos(),
        "items": items(),
        "experiencia": experiencia(),
        "sets": [dict(x, g="Ancient") for x in sets()] + sets_altos(),
        "drops": drops(),
        "clases": clases(),
        "mejora": mejora(),
        "alas": alas(),
        "horarios": horarios(),
        "opciones": opciones(),
        "armas": armas(),
        "especializacion": especializacion(),
    }
    for nombre, valor in datos.items():
        (SALIDA / f"{nombre}.json").write_text(
            json.dumps(valor, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    print("monstruos:", len(datos["monstruos"]), "· items:", len(datos["items"]),
          "· exp normal:", len(datos["experiencia"]["normal"]["acum"]),
          "master:", len(datos["experiencia"]["master"]["acum"]),
          "· sets:", len(datos["sets"]),
          "· drops:", len(datos["drops"]["o"]), "objetos,", len(datos["drops"]["f"]), "fuentes",
          "· clases:", len(datos["clases"]), "· mejora:", len(datos["mejora"]["goblin"]),
          "· alas:", len(datos["alas"]["alas"]),
          "· efectos:", len(datos["especializacion"]["efectos"]),
          "fórmulas:", sum(len(v) for v in datos["especializacion"]["formulas"].values()))


if __name__ == "__main__":
    sys.exit(main())
