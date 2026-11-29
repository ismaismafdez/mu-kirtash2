/* Herramientas interactivas de MU Kirtash.
   Cada <div class="tool" data-tool="id"> lee sus datos de <script id="tool-data-id">
   (generados por tools/herramientas/extraer.py) y se monta aquí. */
(function () {
  "use strict";

  var fmt = new Intl.NumberFormat("es-ES");
  var fmt1 = new Intl.NumberFormat("es-ES", { maximumFractionDigits: 1 });

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function norm(s) {
    return String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  }
  function n(v) { return v == null ? "—" : fmt.format(v); }
  function uid(p) { uid.i = (uid.i || 0) + 1; return "t-" + p + "-" + uid.i; }
  function field(label, control) {
    var id = uid("f");
    return '<label class="tool-field" for="' + id + '"><span>' + esc(label) + "</span>" + control.replace("%ID%", id) + "</label>";
  }
  function debounce(fn, ms) {
    var t; return function () { clearTimeout(t); t = setTimeout(fn, ms); };
  }
  function opts(list, todos) {
    return (todos ? '<option value="">' + esc(todos) + "</option>" : "") +
      list.map(function (v) { return '<option value="' + esc(v) + '">' + esc(v) + "</option>"; }).join("");
  }
  function uniq(arr) {
    return arr.filter(function (v, i, a) { return v && a.indexOf(v) === i; }).sort(function (a, b) { return a.localeCompare(b, "es"); });
  }
  function live(msg) { var el = document.getElementById("live"); if (el) el.textContent = msg; }

  /* --- Buscador de monstruos ------------------------------------------------ */
  function monstruos(root, data) {
    var mapas = uniq(data.map(function (m) { return m.m; }));
    root.innerHTML =
      '<div class="tool-controls">' +
      field("Nombre", '<input id="%ID%" type="search" data-k="q" placeholder="Ej.: Balram, Kundun…">') +
      field("Mapa", '<select id="%ID%" data-k="mapa">' + opts(mapas, "Todos los mapas") + "</select>") +
      field("Nivel desde", '<input id="%ID%" type="number" inputmode="numeric" min="0" data-k="min" placeholder="0">') +
      field("Nivel hasta", '<input id="%ID%" type="number" inputmode="numeric" min="0" data-k="max" placeholder="Sin límite">') +
      "</div>" +
      '<p class="tool-count" aria-live="polite"></p>' +
      '<div class="table-wrap" tabindex="0" role="region" aria-label="Monstruos encontrados"><table><thead><tr>' +
      [["n", "Monstruo"], ["m", "Mapa"], ["lv", "Nivel"], ["hp", "Vida"], ["dmg", "Daño"], ["def", "Defensa"]].map(function (c) {
        return '<th scope="col"><button type="button" class="tool-sort" data-sort="' + c[0] + '">' + c[1] + "</button></th>";
      }).join("") + "</tr></thead><tbody></tbody></table></div>" +
      '<button type="button" class="tool-more" hidden></button>';

    var q = root.querySelector('[data-k="q"]'), mapa = root.querySelector('[data-k="mapa"]');
    var min = root.querySelector('[data-k="min"]'), max = root.querySelector('[data-k="max"]');
    var tbody = root.querySelector("tbody"), count = root.querySelector(".tool-count");
    var orden = { k: "lv", dir: 1 }, PASO = 100, visibles = PASO;
    var mas = root.querySelector(".tool-more");
    mas.addEventListener("click", function () { visibles += PASO; pinta(true); });

    function pinta(seguir) {
      if (seguir !== true) visibles = PASO;
      var t = norm(q.value.trim()), m = mapa.value;
      var a = min.value === "" ? -Infinity : +min.value, b = max.value === "" ? Infinity : +max.value;
      var res = data.filter(function (x) {
        return (!t || norm(x.n).indexOf(t) !== -1) && (!m || x.m === m) && x.lv >= a && x.lv <= b;
      });
      res.sort(function (x, y) {
        var u = x[orden.k], v = y[orden.k];
        if (orden.k === "dmg") { u = parseInt(String(u).replace(/\./g, ""), 10) || 0; v = parseInt(String(v).replace(/\./g, ""), 10) || 0; }
        if (typeof u === "string") return u.localeCompare(v, "es") * orden.dir;
        return ((u == null ? -1 : u) - (v == null ? -1 : v)) * orden.dir;
      });
      var total = res.length;
      res = res.slice(0, visibles);
      mas.hidden = total <= visibles;
      mas.textContent = "Ver " + Math.min(PASO, total - visibles) + " más (quedan " + (total - visibles) + ")";
      tbody.innerHTML = res.map(function (x) {
        return '<tr><th scope="row"><a href="' + esc(x.u) + '">' + esc(x.n) + "</a></th><td>" + esc(x.m) + '</td><td class="num">' + n(x.lv) +
          '</td><td class="num">' + n(x.hp) + '</td><td class="num">' + esc(x.dmg || "—") + '</td><td class="num">' + n(x.def) + "</td></tr>";
      }).join("") || '<tr><td colspan="6" class="tool-empty">Ningún monstruo coincide con esos filtros.</td></tr>';
      count.textContent = total + " de " + data.length + " monstruos";
      root.querySelectorAll(".tool-sort").forEach(function (btn) {
        var on = btn.dataset.sort === orden.k;
        btn.parentNode.setAttribute("aria-sort", on ? (orden.dir > 0 ? "ascending" : "descending") : "none");
      });
    }
    root.querySelectorAll(".tool-sort").forEach(function (btn) {
      btn.addEventListener("click", function () {
        orden = { k: btn.dataset.sort, dir: orden.k === btn.dataset.sort ? -orden.dir : 1 };
        pinta();
      });
    });
    var d = debounce(pinta, 120);
    [q, min, max].forEach(function (el) { el.addEventListener("input", d); });
    mapa.addEventListener("change", pinta);
    pinta();
  }

  /* --- Buscador de items ------------------------------------------------------ */
  function items(root, data) {
    var cats = uniq(data.map(function (x) { return x.c; }));
    var LIMITE = 120;
    root.innerHTML =
      '<div class="tool-controls">' +
      field("Nombre o dato", '<input id="%ID%" type="search" data-k="q" placeholder="Ej.: Dragon, Wing, Jewel…">') +
      field("Catálogo", '<select id="%ID%" data-k="cat">' + opts(cats, "Todos los catálogos") + "</select>") +
      "</div>" +
      '<p class="tool-count" aria-live="polite"></p><ul class="tool-results"></ul>';
    var q = root.querySelector('[data-k="q"]'), cat = root.querySelector('[data-k="cat"]');
    var ul = root.querySelector(".tool-results"), count = root.querySelector(".tool-count");
    data.forEach(function (x) { x._t = norm(x.n + " " + x.s + " " + x.d.map(function (p) { return p[1]; }).join(" ")); x._n = norm(x.n); });

    function pinta() {
      var t = norm(q.value.trim()), c = cat.value;
      var res = data.filter(function (x) { return (!c || x.c === c) && (!t || x._t.indexOf(t) !== -1); });
      if (t) res.sort(function (a, b) { return (b._n.indexOf(t) === 0) - (a._n.indexOf(t) === 0); });
      ul.innerHTML = res.slice(0, LIMITE).map(function (x) {
        return '<li class="tool-item"><a href="' + esc(x.u) + '"><strong>' + esc(x.n) + '</strong></a><span class="tool-item-where">' +
          esc(x.c) + (x.s ? " · " + esc(x.s) : "") + "</span>" +
          (x.d.length ? "<dl>" + x.d.map(function (p) { return "<div><dt>" + esc(p[0]) + "</dt><dd>" + esc(p[1]) + "</dd></div>"; }).join("") + "</dl>" : "") + "</li>";
      }).join("") || '<li class="tool-empty">Ningún objeto coincide con la búsqueda.</li>';
      count.textContent = res.length > LIMITE
        ? "Se muestran " + LIMITE + " de " + res.length + " resultados. Afina la búsqueda para ver el resto."
        : res.length + (res.length === 1 ? " resultado" : " resultados");
    }
    q.addEventListener("input", debounce(pinta, 150));
    cat.addEventListener("change", pinta);
    pinta();
  }

  /* --- Calculadora de experiencia ---------------------------------------------- */
  function experiencia(root, data) {
    root.innerHTML =
      '<div class="tool-controls">' +
      field("Tabla", '<select id="%ID%" data-k="tipo"><option value="normal">Niveles normales (1 – ' + data.normal.hasta +
        ')</option><option value="master">Niveles Master (1 – ' + data.master.hasta + ")</option></select>") +
      field("Nivel actual", '<input id="%ID%" type="number" inputmode="numeric" data-k="de" value="1">') +
      field("Nivel objetivo", '<input id="%ID%" type="number" inputmode="numeric" data-k="a" value="400">') +
      field("Experiencia por monstruo (opcional)", '<input id="%ID%" type="number" inputmode="numeric" min="1" data-k="exp" placeholder="Ej.: 5.736">') +
      "</div>" + '<div class="tool-out" aria-live="polite"></div>';
    var get = function (k) { return root.querySelector('[data-k="' + k + '"]'); };
    var out = root.querySelector(".tool-out");

    function pinta() {
      var t = data[get("tipo").value], lo = t.desde, hi = t.hasta;
      var de = Math.round(+get("de").value), a = Math.round(+get("a").value), e = +get("exp").value;
      get("de").min = get("a").min = lo; get("de").max = get("a").max = hi;
      if (!(de >= lo && de <= hi && a >= lo && a <= hi)) {
        out.innerHTML = '<p class="tool-warn">Los niveles tienen que estar entre ' + lo + " y " + hi + ".</p>"; return;
      }
      if (a <= de) { out.innerHTML = '<p class="tool-warn">El nivel objetivo tiene que ser mayor que el actual.</p>'; return; }
      var falta = t.acum[a - lo] - t.acum[de - lo];
      var html = '<div class="tool-stats"><div><span>Experiencia necesaria</span><strong>' + n(falta) + "</strong></div>" +
        "<div><span>Niveles</span><strong>" + (a - de) + "</strong></div>";
      if (e > 0) html += "<div><span>Monstruos a matar</span><strong>" + n(Math.ceil(falta / e)) + "</strong></div>";
      html += "</div>";
      if (e > 0) html += '<p class="tool-hint">Cálculo aproximado: la experiencia por monstruo cambia con tu nivel, el party, los buffs y los eventos.</p>';
      out.innerHTML = html;
    }
    root.querySelectorAll("input,select").forEach(function (el) { el.addEventListener("input", pinta); });
    get("tipo").addEventListener("change", function () {
      var t = data[get("tipo").value];
      get("de").value = t.desde; get("a").value = t.hasta; pinta();
    });
    pinta();
  }

  /* --- Calculadora de especialización de stats -------------------------------------- */
  var STATS = ["Fuerza", "Agilidad", "Vitalidad", "Energía"];
  function especializacion(root, data) {
    var clases = uniq(data.efectos.map(function (e) { return e.clase; }));
    root.innerHTML =
      '<div class="tool-controls">' +
      field("Clase", '<select id="%ID%" data-k="clase">' + opts(clases) + "</select>") +
      STATS.map(function (s) {
        return field(s, '<input id="%ID%" type="number" inputmode="numeric" min="0" max="65000" data-stat="' + s + '" value="1500">');
      }).join("") +
      "</div>" + '<div class="tool-out" aria-live="polite"></div>';
    var out = root.querySelector(".tool-out"), sel = root.querySelector('[data-k="clase"]');

    function bonus(valor, tramos) {
      for (var i = 0; i < tramos.length; i++) {
        var lo = tramos[i][0], hi = tramos[i][1], b = data.bonus[i];
        if (valor <= hi) {
          if (valor < lo) return b[0];
          return b[0] + (valor - lo) / (hi - lo) * (b[1] - b[0]);
        }
      }
      return data.bonus[data.bonus.length - 1][1];
    }
    /* Fórmulas de la guía: "A", "Stat / B" o "A + Stat / B" */
    function evalua(formula, valores) {
      var f = formula.replace(/\(fijo\)/, "").replace(/\./g, "").trim();
      var m = f.match(/^(?:(\d+)\s*\+\s*)?(Fuerza|Agilidad|Vitalidad|Energía)\s*\/\s*(\d+)$/);
      if (m) return (m[1] ? +m[1] : 0) + (valores[m[2]] || 0) / +m[3];
      return /^\d+$/.test(f) ? +f : null;
    }
    function pinta() {
      var clase = sel.value, val = {};
      root.querySelectorAll("[data-stat]").forEach(function (el) { val[el.dataset.stat] = Math.max(0, +el.value || 0); });
      var efectos = data.efectos.filter(function (e) { return e.clase === clase; });
      var html = '<h3 class="tool-h">Bonus de especialización</h3><div class="table-wrap"><table><thead><tr><th scope="col">Efecto</th><th scope="col">Stat</th><th scope="col">Puntos</th><th scope="col">Bonus estimado</th></tr></thead><tbody>' +
        efectos.map(function (e) {
          var v = val[e.stat] || 0, tr = data.tramos[e.tramos] || data.tramos.Normales;
          return "<tr><td>" + esc(e.efecto) + "</td><td>" + esc(e.stat) + '</td><td class="num">' + n(v) + '</td><td class="num"><strong>' + fmt1.format(bonus(v, tr)) + " %</strong></td></tr>";
        }).join("") + "</tbody></table></div>" +
        '<p class="tool-hint">La guía oficial solo da los extremos de cada tramo (por ejemplo, 0 – 10 % entre 1 y 1.500 puntos). El valor intermedio se estima en línea recta. Solo cuentan los puntos repartidos, no los que dan el equipo, las alas o el Master Skill.</p>';
      var key = Object.keys(data.formulas).filter(function (k) { return k.indexOf(clase + " (") === 0; })[0];
      if (key) {
        html += '<h3 class="tool-h">Fórmulas de skills con tus stats</h3><div class="table-wrap"><table><thead><tr><th scope="col">Skill</th><th scope="col">Fórmula</th><th scope="col">Resultado</th></tr></thead><tbody>' +
          data.formulas[key].map(function (f) {
            var r = evalua(f[1], val);
            return "<tr><td>" + esc(f[0]) + "</td><td>" + esc(f[1]) + '</td><td class="num">' + (r == null ? "—" : fmt1.format(r)) + "</td></tr>";
          }).join("") + "</tbody></table></div>" +
          '<p class="tool-hint">La guía oficial no indica en qué unidad se mide el resultado de estas fórmulas.</p>';
      }
      out.innerHTML = html;
    }
    sel.addEventListener("change", pinta);
    root.querySelectorAll("[data-stat]").forEach(function (el) { el.addEventListener("input", debounce(pinta, 100)); });
    pinta();
  }

  /* --- Comparador de sets ancient ------------------------------------------------------ */
  function sets(root, data) {
    var clases = uniq([].concat.apply([], data.map(function (s) { return s.cl.split(/\s*,\s*/); })));
    var familias = uniq(data.map(function (s) { return s.g; }));
    var nombres = data.map(function (s, i) { return '<option value="' + i + '">' + esc(s.n) + (s.cl ? " · " + esc(s.cl) : "") + "</option>"; });
    var selector = function (k, pre) {
      return '<select id="%ID%" data-set="' + k + '"><option value="">— Ninguno —</option>' + nombres.join("") + "</select>";
    };
    root.innerHTML =
      '<div class="tool-controls">' +
      field("Familia", '<select id="%ID%" data-k="fam">' + opts(familias, "Todas") + "</select>") +
      field("Filtrar por clase", '<select id="%ID%" data-k="clase">' + opts(clases, "Todas las clases") + "</select>") +
      field("Set 1", selector(0)) + field("Set 2", selector(1)) + field("Set 3", selector(2)) +
      "</div>" + '<div class="tool-sets" aria-live="polite"></div>';
    var out = root.querySelector(".tool-sets"), filtro = root.querySelector('[data-k="clase"]'), fam = root.querySelector('[data-k="fam"]');
    function vale(s) { return (!filtro.value || s.cl.indexOf(filtro.value) !== -1) && (!fam.value || s.g === fam.value); }
    var sels = root.querySelectorAll("[data-set]");
    sels[0].value = "0"; sels[1].value = data.length > 1 ? "1" : "";

    function filtra() {
      var c = filtro.value;
      sels.forEach(function (s) {
        Array.prototype.forEach.call(s.options, function (o) {
          if (!o.value) return;
          o.hidden = !vale(data[+o.value]);
        });
        if (s.value && s.options[s.selectedIndex].hidden) s.value = "";
      });
      if (c || fam.value) {
        var libres = data.map(function (s, i) { return i; }).filter(function (i) { return vale(data[i]); });
        sels.forEach(function (s, k) { if (!s.value && libres[k] != null) s.value = String(libres[k]); });
      }
      pinta();
    }
    function pinta() {
      var elegidos = Array.prototype.map.call(sels, function (s) { return s.value === "" ? null : data[+s.value]; }).filter(Boolean);
      if (!elegidos.length) { out.innerHTML = '<p class="tool-empty">Elige al menos un set.</p>'; return; }
      out.innerHTML = elegidos.map(function (s) {
        return '<article class="tool-set"><h3>' + esc(s.n) + "</h3>" + (s.cl ? '<p class="tool-item-where">' + esc(s.cl) + "</p>" : "") +
          (s.u ? '<p class="tool-item-where"><a href="' + esc(s.u) + '">Set ' + esc(s.g) + "</a></p>" : "") +
          (s.p.length ? '<h4>Piezas</h4><ul>' + s.p.map(function (p) { return "<li><span>" + esc(p[0]) + "</span><em>" + esc(p[1]) + "</em></li>"; }).join("") + "</ul>" : "") +
          (s.b.length ? '<h4>Bonus</h4><ul>' + s.b.map(function (b) {
            return "<li><span>" + (b[0] === "Set completo" ? "Set completo" : esc(b[0]) + " piezas") + "</span><em>" + esc(b[1]) + "</em></li>";
          }).join("") + "</ul>" : "") + "</article>";
      }).join("");
    }
    filtro.addEventListener("change", filtra); fam.addEventListener("change", filtra);
    sels.forEach(function (s) { s.addEventListener("change", pinta); });
    pinta();
  }

  /* --- Buscador de drops ---------------------------------------------------- */
  function drops(root, data) {
    var nombres = Object.keys(data.o).sort(function (a, b) { return a.localeCompare(b, "es"); });
    var claves = nombres.map(norm);
    var mapas = uniq(data.f.map(function (f) { return f[0]; }));
    var listaId = uid("dl");
    root.innerHTML =
      '<div class="tool-controls">' +
      field("Objeto", '<input id="%ID%" type="search" data-k="q" list="' + listaId + '" placeholder="Ej.: Jewel of Life, Sphinx Armor…" autocomplete="off">') +
      field("Mapa o evento", '<select id="%ID%" data-k="mapa">' + opts(mapas, "Todos") + "</select>") +
      field("Nivel mínimo del objeto", '<input id="%ID%" type="number" inputmode="numeric" min="0" max="15" data-k="lv" placeholder="Cualquiera">') +
      "</div>" + '<datalist id="' + listaId + '"></datalist>' +
      '<p class="tool-count" aria-live="polite"></p><div class="tool-drops"></div>';
    var q = root.querySelector('[data-k="q"]'), mapa = root.querySelector('[data-k="mapa"]'), lv = root.querySelector('[data-k="lv"]');
    var out = root.querySelector(".tool-drops"), count = root.querySelector(".tool-count"), dl = root.querySelector("datalist");
    var MAX_OBJ = 30;

    function pinta() {
      var t = norm(q.value.trim()), m = mapa.value, minLv = lv.value === "" ? -1 : +lv.value;
      if (t.length < 3 && !m) {
        count.textContent = nombres.length + " objetos indexados. Escribe al menos 3 letras o elige un mapa.";
        out.innerHTML = ""; dl.innerHTML = ""; return;
      }
      var hits = [];
      for (var i = 0; i < nombres.length; i++) if (!t || claves[i].indexOf(t) !== -1) hits.push(i);
      if (t) hits.sort(function (a, b) { return (claves[b] === t) - (claves[a] === t) || (claves[b].indexOf(t) === 0) - (claves[a].indexOf(t) === 0); });
      dl.innerHTML = hits.slice(0, 20).map(function (i) { return '<option value="' + esc(nombres[i]) + '">'; }).join("");
      var bloques = [], total = 0;
      hits.forEach(function (i) {
        var filas = data.o[nombres[i]].filter(function (e) {
          return (!m || data.f[e[0]][0] === m) && (minLv < 0 || e[2] >= minLv);
        });
        if (!filas.length) return;
        total++;
        if (bloques.length >= MAX_OBJ) return;
        var porFuente = {};
        filas.forEach(function (e) { (porFuente[e[0]] = porFuente[e[0]] || []).push(e); });
        bloques.push('<article class="tool-drop"><h3>' + esc(nombres[i]) + "</h3><ul>" +
          Object.keys(porFuente).map(function (k) {
            var f = data.f[k];
            return '<li><a href="' + esc(f[1]) + '">' + esc(f[0]) + "</a> <small>" + esc(f[2]) + "</small>: " +
              porFuente[k].map(function (e) { return esc(data.m[e[1]]) + (e[2] >= 0 ? " (+" + e[2] + ")" : ""); }).join(", ") + "</li>";
          }).join("") + "</ul></article>");
      });
      count.textContent = total ? (total + (total === 1 ? " objeto" : " objetos") + (total > MAX_OBJ ? "; se muestran los " + MAX_OBJ + " primeros, afina la búsqueda." : ".")) : "Ningún objeto coincide.";
      out.innerHTML = bloques.join("");
    }
    var d = debounce(pinta, 150);
    q.addEventListener("input", d); lv.addEventListener("input", d); mapa.addEventListener("change", pinta);
    pinta();
  }

  /* --- Calculadora de stats -------------------------------------------------- */
  var ORDEN_STATS = ["Fuerza", "Agilidad", "Vitalidad", "Energía", "Comando"];
  function stats(root, data) {
    root.innerHTML =
      '<div class="tool-controls">' +
      field("Clase", '<select id="%ID%" data-k="clase">' + data.map(function (c, i) { return '<option value="' + i + '">' + esc(c.n) + "</option>"; }).join("") + "</select>") +
      field("Nivel (1–400)", '<input id="%ID%" type="number" inputmode="numeric" min="1" max="400" value="220" data-k="lv">') +
      field("Nivel al completar la 2.ª quest", '<input id="%ID%" type="number" inputmode="numeric" min="220" max="400" placeholder="Sin hacer" data-k="q2">') +
      field("Puntos extra (quests, frutas…)", '<input id="%ID%" type="number" inputmode="numeric" min="0" value="0" data-k="extra">') +
      '</div><div class="tool-reparto"></div><div class="tool-result" aria-live="polite"></div>';
    var get = function (k) { return root.querySelector('[data-k="' + k + '"]'); };
    var reparto = root.querySelector(".tool-reparto"), out = root.querySelector(".tool-result");

    function montaReparto() {
      var c = data[+get("clase").value];
      reparto.innerHTML = '<div class="tool-controls">' + ORDEN_STATS.filter(function (k) { return k in c.s; }).map(function (k) {
        return field(k + " (base " + c.s[k] + ")", '<input id="%ID%" type="number" inputmode="numeric" min="0" value="0" data-stat="' + esc(k) + '">');
      }).join("") + "</div>";
      get("q2").closest(".tool-field").hidden = !c.q2;
      reparto.querySelectorAll("[data-stat]").forEach(function (el) { el.addEventListener("input", pinta); });
    }
    function pinta() {
      var c = data[+get("clase").value];
      var lv = Math.min(400, Math.max(1, +get("lv").value || 1));
      var q2 = c.q2 && get("q2").value !== "" ? Math.min(lv, Math.max(220, +get("q2").value)) : null;
      var porNivel = (lv - 1) * c.pp + (q2 ? lv - q2 : 0);
      var total = porNivel + Math.max(0, +get("extra").value || 0);
      var usados = 0, val = {};
      reparto.querySelectorAll("[data-stat]").forEach(function (el) { var v = Math.max(0, +el.value || 0); usados += v; val[el.dataset.stat] = c.s[el.dataset.stat] + v; });
      var libres = total - usados;
      var vit = val["Vitalidad"] || 0, ene = val["Energía"] || 0;
      var hp = c.hp[0] + (lv - 1) * c.hp[1] + (vit - c.s["Vitalidad"]) * c.hp[2];
      var mp = c.mp[0] + (lv - 1) * c.mp[1] + (ene - c.s["Energía"]) * c.mp[2];
      out.innerHTML = "<dl>" +
        "<div><dt>Puntos por nivel</dt><dd>" + c.pp + (c.q2 ? " (" + (c.pp + 1) + " tras la 2.ª quest)" : "") + "</dd></div>" +
        "<div><dt>Puntos ganados por nivel</dt><dd>" + n(porNivel) + "</dd></div>" +
        "<div><dt>Puntos totales</dt><dd>" + n(total) + "</dd></div>" +
        '<div><dt>Sin repartir</dt><dd class="' + (libres < 0 ? "tool-bad" : "") + '">' + n(libres) + (libres < 0 ? " (te has pasado)" : "") + "</dd></div>" +
        ORDEN_STATS.filter(function (k) { return k in val; }).map(function (k) { return "<div><dt>" + esc(k) + " final</dt><dd>" + n(val[k]) + "</dd></div>"; }).join("") +
        "<div><dt>Vida aproximada</dt><dd>" + n(Math.floor(hp)) + "</dd></div>" +
        "<div><dt>Maná aproximado</dt><dd>" + n(Math.floor(mp)) + "</dd></div></dl>" +
        '<p class="tool-item-where">Datos de la ficha de <a href="' + esc(c.u) + '">' + esc(c.n) + "</a>. Sin equipo, buffs ni puntos de reset.</p>";
    }
    get("clase").addEventListener("change", function () { montaReparto(); pinta(); });
    ["lv", "q2", "extra"].forEach(function (k) { get(k).addEventListener("input", pinta); });
    montaReparto(); pinta();
  }

  /* --- Calculadora de mejora de objetos ------------------------------------------ */
  function mejora(root, data) {
    var niveles = []; for (var i = 0; i <= 15; i++) niveles.push(i);
    var sel = function (k, v) { return '<select id="%ID%" data-k="' + k + '">' + niveles.map(function (x) { return '<option value="' + x + '"' + (x === v ? " selected" : "") + ">+" + x + "</option>"; }).join("") + "</select>"; };
    root.innerHTML =
      '<div class="tool-controls">' +
      field("Nivel actual", sel("de", 0)) + field("Nivel objetivo", sel("a", 15)) +
      field("Tipo de objeto", '<select id="%ID%" data-k="tipo"><option value="0">Normal</option><option value="1">Excellent / Ancient</option><option value="2">Socket / 380</option></select>') +
      field("Coste en zen", '<select id="%ID%" data-k="zen"><option value="old">Hasta la Season 20</option><option value="s21">Desde la Season 21</option></select>') +
      '<label class="tool-field tool-check"><input type="checkbox" data-k="luck"> <span>El objeto tiene Luck (+25 %)</span></label>' +
      '</div><div class="tool-result" aria-live="polite"></div>';
    var get = function (k) { return root.querySelector('[data-k="' + k + '"]'); };
    var out = root.querySelector(".tool-result");

    function paso(a, tipo, luck) {
      var b = data.bajo.filter(function (x) { return x.a === a; })[0];
      if (b) return { j: b.j, p: Math.min(100, b.p + (luck && b.p < 100 ? 25 : 0)), falla: b.falla, bless: b.j === "Bless" ? 1 : 0, soul: b.j === "Soul" ? 1 : 0, chaos: 0, zen: 0 };
      var g = data.goblin.filter(function (x) { return x.a === a; })[0];
      return { j: "Chaos Goblin", p: Math.min(100, g.p[tipo] + (luck ? 25 : 0)), falla: "pierde", bless: g.bless, soul: g.soul, chaos: g.chaos, zen: g.zen };
    }
    function pinta() {
      var de = +get("de").value, a = +get("a").value, tipo = +get("tipo").value, luck = get("luck").checked, s21 = get("zen").value === "s21";
      if (a <= de) { out.innerHTML = '<p class="tool-empty">El nivel objetivo tiene que ser mayor que el actual.</p>'; return; }
      var filas = [], seguro = 1;
      for (var x = de + 1; x <= a; x++) {
        var p = paso(x, tipo, luck);
        var zen = s21 ? data.zen21[x] : p.zen;
        if (p.falla === "pierde") seguro *= p.p / 100;
        filas.push("<tr><th scope=\"row\">+" + (x - 1) + " → +" + x + "</th><td>" + esc(p.j) + '</td><td class="num">' + p.p + " %</td><td>" +
          { nada: "—", baja: "Baja 1 nivel", cero: "Vuelve a +0", pierde: "Se pierde el objeto" }[p.falla] + "</td><td>" +
          [p.bless ? p.bless + " Bless" : "", p.soul ? p.soul + " Soul" : "", p.chaos ? p.chaos + " Chaos" : ""].filter(Boolean).join(", ") +
          '</td><td class="num">' + (zen ? n(zen) : "—") + "</td></tr>");
      }
      // Simulación: intentos medios hasta llegar (o perder el objeto)
      var N = 4000, llegan = 0, sum = { bless: 0, soul: 0, chaos: 0, zen: 0 };
      for (var k = 0; k < N; k++) {
        var nivel = de, vivo = true, guard = 0;
        while (vivo && nivel < a && guard++ < 5000) {
          var q = paso(nivel + 1, tipo, luck);
          sum.bless += q.bless; sum.soul += q.soul; sum.chaos += q.chaos; sum.zen += s21 ? (data.zen21[nivel + 1] || 0) : q.zen;
          if (Math.random() * 100 < q.p) nivel++;
          else if (q.falla === "baja") nivel = Math.max(0, nivel - 1);
          else if (q.falla === "cero") nivel = 0;
          else if (q.falla === "pierde") vivo = false;
        }
        if (vivo && nivel >= a) llegan++;
      }
      out.innerHTML =
        '<div class="table-wrap" tabindex="0" role="region" aria-label="Pasos de mejora"><table><thead><tr><th scope="col">Paso</th><th scope="col">Material</th><th scope="col">Éxito</th><th scope="col">Si falla</th><th scope="col">Joyas</th><th scope="col">Zen</th></tr></thead><tbody>' +
        filas.join("") + "</tbody></table></div>" +
        "<dl>" +
        (a > 9 ? "<div><dt>Llegar sin perder el objeto (desde +" + Math.max(de, 9) + ")</dt><dd>" + fmt1.format(seguro * 100) + " %</dd></div>" : "") +
        "<div><dt>Simulación: llegan a +" + a + "</dt><dd>" + fmt1.format(llegan / N * 100) + " % de " + n(N) + " intentos</dd></div>" +
        "<div><dt>Gasto medio por intento completo</dt><dd>" + fmt1.format(sum.bless / N) + " Bless, " + fmt1.format(sum.soul / N) + " Soul, " + fmt1.format(sum.chaos / N) + " Chaos" +
        (sum.zen ? ", " + n(Math.round(sum.zen / N)) + " de zen" : "") + "</dd></div></dl>";
    }
    root.querySelectorAll("select,input").forEach(function (el) { el.addEventListener("change", pinta); });
    pinta();
  }

  /* --- Comparador de alas -------------------------------------------------------- */
  function alas(root, data) {
    var grupos = uniq(data.alas.map(function (a) { return a.g; }));
    var niveles = []; for (var i = 0; i <= 15; i++) niveles.push('<option value="' + i + '">+' + i + "</option>");
    root.innerHTML =
      '<div class="tool-controls">' +
      field("Generación", '<select id="%ID%" data-k="g">' + opts(grupos, "Todas") + "</select>") +
      field("Clase o ala", '<input id="%ID%" type="search" data-k="q" placeholder="Ej.: Elf, Storm…">') +
      field("Nivel del ala", '<select id="%ID%" data-k="lv">' + niveles.join("") + "</select>") +
      '</div><p class="tool-count" aria-live="polite"></p>' +
      '<div class="table-wrap" tabindex="0" role="region" aria-label="Alas"><table><thead><tr><th scope="col">Ala o capa</th><th scope="col">Usado por</th><th scope="col">Nivel req.</th><th scope="col">Defensa</th><th scope="col">Incr. daño</th><th scope="col">Absorción</th></tr></thead><tbody></tbody></table></div>';
    var get = function (k) { return root.querySelector('[data-k="' + k + '"]'); };
    get("lv").value = "15";
    var tbody = root.querySelector("tbody"), count = root.querySelector(".tool-count");
    function val(f, N, def) {
      if (!f) return null;
      var v = f[0] + f[1] * N;
      if (def && f[2] && N >= 10) for (var k = 0; k < N - 9; k++) v += data.extra[f[2]][k];
      return v;
    }
    function req(txt, N) {
      var m = /^(\d+)\s*\+\s*N\s*×\s*(\d+)/.exec(txt);
      return m ? +m[1] + +m[2] * N : txt;
    }
    function pinta() {
      var g = get("g").value, t = norm(get("q").value.trim()), N = +get("lv").value;
      var res = data.alas.filter(function (a) { return (!g || a.g === g) && (!t || norm(a.n + " " + a.cl).indexOf(t) !== -1); });
      res.sort(function (x, y) { return (val(y.def, N, true) || 0) - (val(x.def, N, true) || 0); });
      count.textContent = res.length + (res.length === 1 ? " ala" : " alas") + " a +" + N + ", ordenadas por defensa.";
      var pc = function (v) { return v == null ? "—" : v + " %"; };
      tbody.innerHTML = res.map(function (a) {
        return '<tr><th scope="row">' + esc(a.n) + "</th><td>" + esc(a.cl) + '</td><td class="num">' + esc(req(a.lv, N)) +
          '</td><td class="num">' + (val(a.def, N, true) == null ? "—" : n(val(a.def, N, true))) + '</td><td class="num">' + pc(val(a.inc, N)) + '</td><td class="num">' + pc(val(a.abs, N)) + "</td></tr>";
      }).join("") || '<tr><td colspan="6" class="tool-empty">Ningún ala coincide.</td></tr>';
    }
    get("g").addEventListener("change", pinta); get("lv").addEventListener("change", pinta); get("q").addEventListener("input", debounce(pinta, 120));
    pinta();
  }

  /* --- Horario de eventos --------------------------------------------------- */
  function horarios(root, data) {
    var KEY = "mk-horario-offset", guardado = 0;
    try { guardado = parseFloat(localStorage.getItem(KEY)) || 0; } catch (e) { /* sin almacenamiento */ }
    var nombres = uniq(data.map(function (e) { return e.n; }));
    root.innerHTML =
      '<div class="tool-controls">' +
      field("Diferencia de la hora del servidor con la tuya (horas)", '<input id="%ID%" type="number" step="0.5" min="-14" max="14" data-k="off" value="' + guardado + '">') +
      field("Evento", '<select id="%ID%" data-k="ev">' + opts(nombres, "Todos") + "</select>") +
      '</div><p class="tool-hint" data-k="reloj"></p><div class="tool-result" aria-live="polite"></div>';
    var get = function (k) { return root.querySelector('[data-k="' + k + '"]'); };
    var out = root.querySelector(".tool-result");
    var DIAS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
    var hm = new Intl.DateTimeFormat("es-ES", { hour: "2-digit", minute: "2-digit" });
    var dia = new Intl.DateTimeFormat("es-ES", { weekday: "long" });

    function ocurrencias(off) {
      // Devuelve [{e, ini (Date local), fin}] desde hace 2 h hasta dentro de 7 días
      var ahora = Date.now(), res = [];
      data.forEach(function (e) {
        for (var dd = -1; dd <= 7; dd++) {
          e.h.forEach(function (h) {
            var p = h.split(":"), base;
            if (e.utc) {
              var u = new Date(ahora); u.setUTCHours(+p[0], +p[1], 0, 0); base = u.getTime() + dd * 864e5;
              var diaRef = new Date(base).getUTCDay();
            } else {
              // hora del servidor = hora local + off
              var srv = new Date(ahora + off * 36e5);
              srv.setHours(+p[0], +p[1], 0, 0);
              var diaRef = new Date(srv.getTime() + dd * 864e5).getDay();
              base = srv.getTime() + dd * 864e5 - off * 36e5;
            }
            if (e.dias && e.dias.indexOf(diaRef) === -1) return;
            if (base + e.d * 6e4 < ahora - 2 * 36e5 || base > ahora + 7 * 864e5) return;
            res.push({ e: e, ini: base, fin: base + e.d * 6e4 });
          });
        }
      });
      return res.sort(function (a, b) { return a.ini - b.ini; });
    }
    function falta(ms) {
      var m = Math.round(ms / 6e4);
      if (m < 60) return "en " + m + " min";
      var h = Math.floor(m / 60); m = m % 60;
      if (h >= 24) return "en " + Math.floor(h / 24) + " d " + (h % 24) + " h";
      return "en " + h + " h" + (m ? " " + m + " min" : "");
    }
    function fila(o, estado) {
      return "<tr><th scope=\"row\"><a href=\"" + esc(o.e.u) + "\">" + esc(o.e.n) + "</a></th><td>" + dia.format(o.ini) + " " + hm.format(o.ini) +
        "</td><td>" + estado + "</td><td>" + esc(o.e.nota || (o.e.utc ? "Horario en UTC" : "")) + "</td></tr>";
    }
    function tabla(titulo, filas, vacio) {
      return '<h3 class="tool-h">' + titulo + "</h3>" + (filas.length ?
        '<div class="table-wrap" tabindex="0" role="region" aria-label="' + titulo + '"><table><thead><tr><th scope="col">Evento</th><th scope="col">Tu hora</th><th scope="col">Estado</th><th scope="col">Nota</th></tr></thead><tbody>' +
        filas.join("") + "</tbody></table></div>" : '<p class="tool-empty">' + vacio + "</p>");
    }
    function pinta() {
      var off = parseFloat(get("off").value) || 0, f = get("ev").value, ahora = Date.now();
      try { localStorage.setItem(KEY, String(off)); } catch (e) { /* nada */ }
      get("reloj").textContent = "Tu hora: " + hm.format(ahora) + " · Hora del servidor: " + hm.format(ahora + off * 36e5) + " (" + DIAS[new Date(ahora + off * 36e5).getDay()] + ")";
      var occ = ocurrencias(off).filter(function (o) { return !f || o.e.n === f; });
      var ya = occ.filter(function (o) { return o.ini <= ahora && o.fin > ahora; });
      var prox = occ.filter(function (o) { return o.ini > ahora; }).slice(0, f ? 10 : 15);
      out.innerHTML =
        tabla("En curso", ya.map(function (o) { return fila(o, "Termina " + falta(o.fin - ahora)); }), "Ahora no hay ningún evento en marcha.") +
        tabla("Próximos", prox.map(function (o) { return fila(o, falta(o.ini - ahora)); }), "No hay próximas convocatorias en los próximos 7 días.");
    }
    get("off").addEventListener("input", pinta); get("ev").addEventListener("change", pinta);
    pinta();
    setInterval(pinta, 30000);
  }

  /* --- Opciones Socket y Harmony -------------------------------------------- */
  function opciones(root, data) {
    var tiposH = Object.keys(data.harmony);
    var niveles = []; for (var i = 0; i <= 15; i++) niveles.push('<option value="' + i + '">+' + i + "</option>");
    var TIPOS_S = [["arma", "Espada, hacha, maza, arco, ballesta o cetro"], ["baston", "Bastón, stick o libro de Summoner"], ["armadura", "Casco, armadura, pantalón, guantes, botas o escudo"]];
    root.innerHTML =
      '<div class="tool-tabs" role="tablist">' +
      '<button type="button" role="tab" aria-selected="true" data-tab="h">Jewel of Harmony</button>' +
      '<button type="button" role="tab" aria-selected="false" data-tab="s">Esferas Socket</button></div>' +
      '<div data-panel="h"><div class="tool-controls">' +
      field("Tipo de objeto", '<select id="%ID%" data-k="ht">' + tiposH.map(function (t) { return '<option>' + esc(t) + "</option>"; }).join("") + "</select>") +
      field("Nivel del objeto", '<select id="%ID%" data-k="hl">' + niveles.join("") + "</select>") +
      '</div><div class="tool-result" data-out="h" aria-live="polite"></div></div>' +
      '<div data-panel="s" hidden><div class="tool-controls">' +
      field("Objeto", '<select id="%ID%" data-k="st">' + TIPOS_S.map(function (t) { return '<option value="' + t[0] + '">' + esc(t[1]) + "</option>"; }).join("") + "</select>") +
      "</div><div class=\"tool-controls\" data-k=\"ranuras\"></div><div class=\"tool-result\" data-out=\"s\" aria-live=\"polite\"></div></div>";
    var get = function (k) { return root.querySelector('[data-k="' + k + '"]'); };
    root.querySelectorAll("[data-tab]").forEach(function (b) {
      b.addEventListener("click", function () {
        root.querySelectorAll("[data-tab]").forEach(function (x) { x.setAttribute("aria-selected", String(x === b)); });
        root.querySelectorAll("[data-panel]").forEach(function (p) { p.hidden = p.dataset.panel !== b.dataset.tab; });
      });
    });

    function pintaH() {
      var t = get("ht").value, lv = +get("hl").value;
      var filas = data.harmony[t].map(function (o) { return [o[0], o[1][lv]]; });
      var si = filas.filter(function (f) { return f[1] && f[1] !== "—"; }), no = filas.filter(function (f) { return !f[1] || f[1] === "—"; });
      root.querySelector('[data-out="h"]').innerHTML =
        '<div class="table-wrap" tabindex="0" role="region" aria-label="Opciones disponibles"><table><thead><tr><th scope="col">Opción disponible a +' + lv + '</th><th scope="col">Valor</th></tr></thead><tbody>' +
        si.map(function (f) { return '<tr><th scope="row">' + esc(f[0]) + '</th><td class="num">' + esc(f[1]) + "</td></tr>"; }).join("") + "</tbody></table></div>" +
        (no.length ? '<p class="tool-hint">Aún no disponibles a este nivel: ' + no.map(function (f) { return esc(f[0]); }).join(", ") + ".</p>" : "") +
        '<p class="tool-item-where">Datos de <a href="' + esc(data.u.harmony) + '">Todo sobre las opciones Jewel of Harmony</a>.</p>';
    }

    function elementos(tipo) {
      var g = tipo === "armadura" ? "armadura" : "arma";
      return Object.keys(data.esferas).filter(function (e) { return data.esferas[e].g === g; });
    }
    function montaRanuras() {
      var els = elementos(get("st").value), cont = get("ranuras"), html = "";
      for (var r = 1; r <= 5; r++) {
        var opcs = '<option value="">— Vacía —</option>' + els.map(function (e) {
          return '<optgroup label="' + esc(e) + '">' + data.esferas[e].o.map(function (o, k) { return '<option value="' + esc(e) + "|" + k + '">' + esc(o[0]) + "</option>"; }).join("") + "</optgroup>";
        }).join("");
        html += field("Ranura " + r, '<select id="%ID%" data-slot="' + r + '">' + opcs + "</select>") +
          field("Nivel de la esfera " + r, '<select id="%ID%" data-nv="' + r + '"><option value="0">1</option><option value="1">2</option><option value="2">3</option><option value="3">4</option><option value="4" selected>5</option></select>');
      }
      cont.innerHTML = html;
      cont.querySelectorAll("select").forEach(function (s) { s.addEventListener("change", pintaS); });
    }
    function pintaS() {
      var tipo = get("st").value, filas = [], orden = [];
      for (var r = 1; r <= 5; r++) {
        var v = root.querySelector('[data-slot="' + r + '"]').value, nv = +root.querySelector('[data-nv="' + r + '"]').value;
        if (!v) { orden.push(""); continue; }
        var p = v.split("|"), o = data.esferas[p[0]].o[+p[1]];
        orden.push(p[0]);
        filas.push("<tr><th scope=\"row\">" + r + "</th><td>" + esc(p[0]) + "</td><td>" + esc(o[0]) + '</td><td class="num">' + esc(o[1][nv]) + "</td></tr>");
      }
      var obj = { arma: "Espada", baston: "Bastón", armadura: "Casco" }[tipo];
      var bonus = data.bonus.filter(function (b) { return b[0].indexOf(obj) !== -1 && b[1] === orden[0] && b[2] === orden[1] && b[3] === orden[2]; })[0];
      var posibles = data.bonus.filter(function (b) { return b[0].indexOf(obj) !== -1; });
      root.querySelector('[data-out="s"]').innerHTML =
        (filas.length ? '<div class="table-wrap" tabindex="0" role="region" aria-label="Opciones elegidas"><table><thead><tr><th scope="col">Ranura</th><th scope="col">Esfera</th><th scope="col">Opción</th><th scope="col">Valor</th></tr></thead><tbody>' + filas.join("") + "</tbody></table></div>" : '<p class="tool-empty">Elige una opción en alguna ranura.</p>') +
        "<dl><div><dt>Bonus socket (ranuras 1-2-3, 30 % de probabilidad)</dt><dd>" + (bonus ? esc(bonus[4]) : "Ninguno con este orden") + "</dd></div></dl>" +
        '<p class="tool-hint">Órdenes con bonus para este objeto: ' + posibles.map(function (b) { return esc(b[1] + " → " + b[2] + " → " + b[3]) + " (" + esc(b[4]) + ")"; }).join("; ") + ".</p>" +
        '<p class="tool-item-where">Datos de <a href="' + esc(data.u.socket) + '">Todo sobre las opciones Socket</a>.</p>';
    }
    get("ht").addEventListener("change", pintaH); get("hl").addEventListener("change", pintaH);
    get("st").addEventListener("change", function () { montaRanuras(); pintaS(); });
    pintaH(); montaRanuras(); pintaS();
  }

  /* --- Comparador de armas ---------------------------------------------------- */
  function armas(root, data) {
    var familias = uniq(data.map(function (a) { return a.g; }));
    root.innerHTML =
      '<div class="tool-controls">' +
      field("Familia", '<select id="%ID%" data-k="g">' + opts(familias, "Todas") + "</select>") +
      field("Clase, tipo o nombre", '<input id="%ID%" type="search" data-k="q" placeholder="Ej.: Elf, Bow, Dark Knight…">') +
      field("Tu Fuerza", '<input id="%ID%" type="number" inputmode="numeric" min="0" data-k="f" placeholder="Opcional">') +
      field("Tu Agilidad", '<input id="%ID%" type="number" inputmode="numeric" min="0" data-k="a" placeholder="Opcional">') +
      field("Tu Energía", '<input id="%ID%" type="number" inputmode="numeric" min="0" data-k="e" placeholder="Opcional">') +
      '</div><p class="tool-count" aria-live="polite"></p>' +
      '<div class="table-wrap" tabindex="0" role="region" aria-label="Armas"><table><thead><tr><th scope="col">Arma</th><th scope="col">Familia</th><th scope="col">Clase o tipo</th><th scope="col">Daño</th><th scope="col">Magia o poder</th><th scope="col">Vel.</th><th scope="col">Requisitos</th></tr></thead><tbody></tbody></table></div>';
    var get = function (k) { return root.querySelector('[data-k="' + k + '"]'); };
    var tbody = root.querySelector("tbody"), count = root.querySelector(".tool-count");
    function req(r, stat) {
      var m = new RegExp(stat + " ([\\d.]+)(?:\\s*[–-]\\s*([\\d.]+))?").exec(r);
      if (!m) return 0;
      var a = +m[1].replace(/\./g, ""), b = m[2] ? +m[2].replace(/\./g, "") : a;
      return Math.min(a, b);
    }
    data.forEach(function (a) { a._t = norm(a.n + " " + a.cl + " " + a.g); a._r = { f: req(a.r, "Fuerza"), a: req(a.r, "Agilidad"), e: req(a.r, "Energía") }; });
    function pinta() {
      var g = get("g").value, t = norm(get("q").value.trim());
      var mis = { f: get("f").value, a: get("a").value, e: get("e").value }, conStats = mis.f !== "" || mis.a !== "" || mis.e !== "";
      var res = data.filter(function (a) { return (!g || a.g === g) && (!t || a._t.indexOf(t) !== -1); });
      res.sort(function (x, y) { return (y.max || 0) - (x.max || 0); });
      var ok = 0;
      tbody.innerHTML = res.map(function (a) {
        var puede = conStats && ["f", "a", "e"].every(function (k) { return !a._r[k] || (+mis[k] || 0) >= a._r[k]; });
        if (puede) ok++;
        return '<tr' + (puede ? ' class="tool-ok"' : "") + '><th scope="row"><a href="' + esc(a.u) + '">' + esc(a.n) + "</a>" + (puede ? " ✓" : "") + "</th><td>" + esc(a.g) + "</td><td>" + esc(a.cl || "—") +
          '</td><td class="num">' + esc(a.d) + "</td><td>" + esc(a.m || "—") + '</td><td class="num">' + esc(a.v || "—") + "</td><td>" + esc(a.r || "—") + "</td></tr>";
      }).join("") || '<tr><td colspan="7" class="tool-empty">Ninguna arma coincide.</td></tr>';
      count.textContent = res.length + (res.length === 1 ? " arma" : " armas") + ", ordenadas por daño máximo." + (conStats ? " Con tus stats puedes llevar " + ok + " (marcadas con ✓)." : "");
    }
    root.querySelectorAll("input").forEach(function (el) { el.addEventListener("input", debounce(pinta, 120)); });
    get("g").addEventListener("change", pinta);
    pinta();
  }

  var TOOLS = { monstruos: monstruos, items: items, experiencia: experiencia, especializacion: especializacion, sets: sets, drops: drops, clases: stats, mejora: mejora, alas: alas, horarios: horarios, opciones: opciones, armas: armas };

  document.querySelectorAll(".tool[data-tool]").forEach(function (root) {
    var id = root.dataset.tool, src = document.getElementById("tool-data-" + id);
    if (!TOOLS[id] || !src) return;
    try {
      TOOLS[id](root, JSON.parse(src.textContent));
    } catch (e) {
      root.innerHTML = '<p class="tool-warn">No se pudo cargar la herramienta.</p>';
      if (window.console) console.error(e);
    }
  });
  live("");
})();
