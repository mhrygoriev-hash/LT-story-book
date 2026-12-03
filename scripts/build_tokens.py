#!/usr/bin/env python3
"""Собирает src/tokens/* из выгрузки Figma (папка figma/).

Источник: файл-библиотека «UI | 🪀 AllRight», коллекции 🔸 Primitives и 🔹 Semantic,
локальные text / paint / effect styles. Перезапуск: `npm run tokens`.
Имена переменных в Figma уже записаны как CSS-переменные (--color-purple-600),
поэтому имя в коде = последний сегмент пути в Figma, 1:1.
"""
import json, math, re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
FIG = ROOT / "figma"
OUT = ROOT / "src" / "tokens"

prims = json.loads((FIG / "primitives.json").read_text())
sems = json.loads((FIG / "semantic.json").read_text())
texts = json.loads((FIG / "text.json").read_text())
styles = json.loads((FIG / "styles.json").read_text())

def leaf(path): return path.split("/")[-1]
def group(path): return path.split("/")[-2] if "/" in path else ""

FAMILY_FALLBACK = {"Montserrat": '"Montserrat", system-ui, sans-serif', "Open sans": '"Open Sans", system-ui, sans-serif'}

def fmt_float(name, v):
    v = round(float(v), 4)
    s = str(int(v)) if v == int(v) else f"{v:g}"
    if name.startswith("--opacity-"): return f"{v/100:g}"
    if name.startswith("--font-weight-"): return s
    return f"{s}px"

prim_out, prim_by_name, problems = [], {}, []
for path, t, v in prims:
    n = leaf(path)
    if t == "C": css = v
    elif t == "F": css = fmt_float(n, v)
    else: css = FAMILY_FALLBACK.get(v, f'"{v}", sans-serif')
    prim_out.append({"name": n, "group": group(path), "category": path.split("/")[0], "type": t, "value": css, "raw": v})
    prim_by_name[n] = css

sem_out = []
for path, t, v in sems:
    n = leaf(path); target = leaf(v[1:]) if isinstance(v, str) and v.startswith("@") else None
    if target and target not in prim_by_name: problems.append(f"Неразрешённый алиас {n} → {target}")
    sem_out.append({"name": n, "group": group(path), "type": t, "alias": target,
                    "resolved": prim_by_name.get(target) if target else v})

def find_prim(prefix, raw):
    for p in prim_out:
        if p["name"].startswith(prefix) and p["type"] == "F" and abs(float(p["raw"]) - raw) < 1e-6:
            return p["name"]
    return None
WEIGHT = {"Regular": 400, "Medium": 500, "SemiBold": 600, "Bold": 700, "Light": 300}
text_out = []
for s in texts:
    n = s["n"]; size = s["sz"]; lh = float(s["lh"].rstrip("px")); w = WEIGHT.get(s["st"], 400)
    fam = "--font-family-sans" if s["f"] == "Montserrat" else "--font-family-serif"
    fs = find_prim("--font-size-", size); lhv = find_prim("--line-height-", lh); fw = find_prim("--font-weight-", w)
    ls_raw = float(s["ls"].rstrip("px")); lsv = find_prim("--letter-spacing-", ls_raw)
    text_out.append({"name": n, "family": s["f"], "weight": w, "size": size, "lineHeight": lh,
                     "letterSpacing": ls_raw, "uppercase": s["tc"] == "UPPER",
                     "font": f"var({fw}) var({fs})/var({lhv}) var({fam})",
                     "ls": f"var({lsv})" if lsv else f"{ls_raw:g}px"})

def css_angle(tr):
    (a, b, c), (d, e, f) = tr
    det = a * e - b * d
    if abs(det) < 1e-9 or abs(det) > 1e6: return 180.0
    ia, ib, id_, ie = e / det, -b / det, -d / det, a / det
    def inv(gx, gy):
        x, y = gx - c, gy - f
        return ia * x + ib * y, id_ * x + ie * y
    sx, sy = inv(0, .5); ex, ey = inv(1, .5)
    return (math.degrees(math.atan2(ex - sx, -(ey - sy))) + 360) % 360
grad_out = []
for p in styles["paints"]:
    layers = []
    for layer in p["ps"]:
        if layer["t"].startswith("GRADIENT"):
            ang = round(css_angle(layer["tr"]))
            stops = ", ".join(f"{c} {round(pos*100,1):g}%" for c, pos in layer["stops"])
            layers.append(f"linear-gradient({ang}deg, {stops})")
        elif layer["t"] == "S": layers.append(f"linear-gradient({layer['c']}, {layer['c']})")
    grad_out.append({"name": p["n"], "css": ", ".join(reversed(layers)), "layers": len(layers)})
    if len(layers) > 1: problems.append(f"{p['n']}: {len(layers)} слоя заливки (лишний solid под градиентом?)")

def shadow_css(e):
    x, y = e["o"] or [0, 0]
    inset = "inset " if e["t"] == "INNER_SHADOW" else ""
    return f"{inset}{x:g}px {y:g}px {e['r']:g}px {e['sp']:g}px {e['c']}"
fx_out = []
for s in styles["effects"]:
    if s["e"][0]["t"] == "BACKGROUND_BLUR":
        fx_out.append({"name": s["n"], "kind": "blur", "css": f"blur({s['e'][0]['r']/2:g}px)"})
    else:
        fx_out.append({"name": s["n"], "kind": "inner" if s["e"][0]["t"] == "INNER_SHADOW" else "drop",
                       "css": ", ".join(shadow_css(e) for e in s["e"])})
EXTERNAL = [
    {"name": "--shadow-button", "kind": "drop", "external": "Shadow out/button",
     "css": "0px 0px 15px 0px #00000026, 0px 2px 6px 0px #0000000f"},
    {"name": "--shadow-button-hover", "kind": "drop", "external": "Shadow out/button hover",
     "css": "0px 0px 20px 0px #0000001a, 0px 2px 6px 0px #0000001a"},
]

L = ["/* Сгенерировано scripts/build_tokens.py из Figma «UI | 🪀 AllRight». Не редактируйте вручную. */",
     "/* В Variables один режим (Mode 1) — тема одна, всё в :root. */", ":root {", "  /* 🔸 Primitives */"]
cat = None
for p in prim_out:
    if p["category"] != cat: cat = p["category"]; L.append(f"\n  /* {cat} */")
    L.append(f"  {p['name']}: {p['value']};")
L.append("\n  /* 🔹 Semantic (алиасы на примитивы) */")
for s in sem_out:
    L.append(f"  {s['name']}: {'var(' + s['alias'] + ')' if s['alias'] else s['resolved']};")
L.append("\n  /* Text styles → shorthand для `font:` + трекинг */")
for t in text_out:
    L.append(f"  {t['name']}: {t['font']};")
    L.append(f"  {t['name']}-tracking: {t['ls']};")
L.append("\n  /* Paint styles (градиенты) */")
for g in grad_out: L.append(f"  {g['name']}: {g['css']};")
L.append("\n  /* Effect styles */")
for f in fx_out: L.append(f"  {f['name']}: {f['css']};")
L.append("\n  /* ⚠ Внешние эффекты: используются компонентами, но живут не в этой библиотеке */")
for f in EXTERNAL: L.append(f"  {f['name']}: {f['css']}; /* Figma: {f['external']} */")
L.append("}\n")
L.append("/* Утилитарные классы текстовых стилей */")
for t in text_out:
    cls = t["name"].lstrip("-")
    tt = " text-transform: uppercase;" if t["uppercase"] else ""
    L.append(f".{cls} {{ font: var({t['name']}); letter-spacing: var({t['name']}-tracking);{tt} }}")
(OUT / "tokens.css").write_text("\n".join(L) + "\n")

def camel(n): return re.sub(r"-(\w)", lambda m: m.group(1).upper(), n.lstrip("-"))
ts = ["// Сгенерировано scripts/build_tokens.py. Значения — ссылки на CSS-переменные из tokens.css.",
      "export const tokens = {"]
for title, items in [("primitives", prim_out), ("semantic", sem_out)]:
    ts.append(f"  {title}: {{")
    for it in items: ts.append(f"    {camel(it['name'])}: 'var({it['name']})',")
    ts.append("  },")
ts.append("  text: {"); [ts.append(f"    {camel(t['name'])}: 'var({t['name']})',") for t in text_out]; ts.append("  },")
ts.append("  gradient: {"); [ts.append(f"    {camel(g['name'])}: 'var({g['name']})',") for g in grad_out]; ts.append("  },")
ts.append("  effect: {"); [ts.append(f"    {camel(f['name'])}: 'var({f['name']})',") for f in fx_out + EXTERNAL]; ts.append("  },")
ts.append("} as const;\n\nexport type Tokens = typeof tokens;\n")
(OUT / "tokens.ts").write_text("\n".join(ts))

w3c = {"primitives": {}, "semantic": {}}
for p in prim_out:
    w3c["primitives"][p["name"].lstrip("-")] = {"$type": {"C": "color", "F": "dimension", "S": "fontFamily"}[p["type"]], "$value": p["value"]}
for s in sem_out:
    w3c["semantic"][s["name"].lstrip("-")] = {"$type": "color" if s["type"] == "C" else "dimension",
                                              "$value": "{primitives." + s["alias"].lstrip("-") + "}" if s["alias"] else s["resolved"]}
(OUT / "tokens.json").write_text(json.dumps(w3c, indent=2, ensure_ascii=False))

meta = {"primitives": prim_out, "semantic": sem_out, "textStyles": text_out,
        "gradients": grad_out, "effects": fx_out + EXTERNAL}
(OUT / "tokens.meta.ts").write_text("// Сгенерировано scripts/build_tokens.py — данные для страниц Foundations.\n"
    "export const meta = " + json.dumps(meta, ensure_ascii=False, indent=1) + " as const;\n")

print(f"primitives={len(prim_out)} semantic={len(sem_out)} text={len(text_out)} gradients={len(grad_out)} effects={len(fx_out)}+{len(EXTERNAL)} external")
for pr in problems: print("⚠", pr)
