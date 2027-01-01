#!/usr/bin/env python3
"""Coloca en la portada las reseñas de la ficha de Google.

Uso (desde la raíz): python3 scripts/resenas.py resenas.json
El JSON es la respuesta de GOOGLE_BUSINESS_PROFILE_GET_REVIEWS (Composio) con
average_rating, total_review_count y reviews. No hay que tocarle nada.

Samuel dio permiso fijo el 28/12/2026 para publicar solas las de 4 y 5 estrellas.
- Se ven las 6 más recientes con texto, tal cual (sin la traducción de Google).
- La nota y el total son siempre los reales.
- Las de 3 o menos, y las que llevan enlaces, no se publican: salen como AVISO.
Salidas: «SIN CAMBIOS», «CAMBIADO» o un error (y entonces no se toca nada).
"""
import html
import json
import os
import re
import sys

PORTADA = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "bautruthslab", "index.html")
NOTAS = {"ONE": 1, "TWO": 2, "THREE": 3, "FOUR": 4, "FIVE": 5}
CUANTAS = 6


def texto(c):
    """Lo que escribió la persona, sin la traducción que añade Google."""
    c = c or ""
    if "(Original)" in c:
        c = c.split("(Original)", 1)[1]
    return re.split(r"\(Translated by Google\)", c)[0].strip()


def nombre(r):
    """Nombre público, sin correos (a veces Google los trae partidos: «a@gmail. com»)."""
    r = r.get("reviewer") or {}
    n = re.sub(r"\S+@\S*?(\.\s*(com|es|net|org|cat|eu)\b|(?=\s|$))", "", r.get("display_name") or "")
    n = " ".join(n.split())
    return n if n and not r.get("is_anonymous") else "Cliente de Google"


def tarjeta(r):
    n, k = nombre(r), NOTAS[r["star_rating"]]
    t = re.sub(r"\s*\n\s*", "<br>", html.escape(texto(r["comment"]), quote=False))
    return (f'<figure><figcaption><span class="gav" aria-hidden="true">{html.escape(n[0].upper())}</span>'
            f'<span class="gnm">{html.escape(n)}<small>Reseña en Google</small></span></figcaption>'
            f'<span class="gest" role="img" aria-label="{k} estrellas de 5">{"★" * k}{"☆" * (5 - k)}</span>'
            f"<blockquote>{t}</blockquote></figure>")


def cambia(patron, nuevo, s):
    s, k = re.subn(patron, lambda m: m.group(1) + nuevo + m.group(2), s, flags=re.S)
    if k != 1:
        sys.exit(f"ERROR: la portada ha cambiado y no encuentro {patron!r}. No se ha tocado nada.")
    return s


def main():
    d = json.load(open(sys.argv[1], encoding="utf-8"))
    todas, total, media = d["reviews"], d["total_review_count"], d["average_rating"]
    s = original = open(PORTADA, encoding="utf-8").read()
    antes = re.search(r'class="gtxt">(?:<b>)?(\d+)(?:</b>)? reseñas', s)
    hasta = re.search(r'data-hasta="([^"]*)"', s)
    if not antes or not hasta:
        sys.exit("ERROR: la portada ha cambiado y no encuentro el total de reseñas. No se ha tocado nada.")
    antes, hasta = int(antes.group(1)), hasta.group(1)
    # Una respuesta a medias de Google no puede vaciar la portada.
    if not todas or not 1 <= media <= 5 or total < antes - 2 or (not d.get("has_more") and len(todas) != total):
        sys.exit(f"ERROR: respuesta rara de Google (total {total}, recibidas {len(todas)}, antes {antes}). No se ha tocado nada.")
    todas = sorted(todas, key=lambda r: r["create_time"], reverse=True)
    buenas = []
    for r in todas:
        t, k = texto(r.get("comment")), NOTAS.get(r["star_rating"], 0)
        enlace = re.search(r"https?://|www\.|\b[\w-]+\.(com|es|net|org|io|ru)\b", t + " " + nombre(r), re.I)
        if k >= 4 and not enlace:
            if t:
                buenas.append(r)
        elif r["create_time"] > hasta:
            print(f"AVISO: reseña de {nombre(r)} ({k} estrellas) sin publicar, la decide Samuel: {t or '(sin texto)'}")
    if not buenas:
        sys.exit("ERROR: no hay ninguna reseña que enseñar. No se ha tocado nada.")
    s = cambia(r'(<div class="quotes gq"[^>]*>).*?(</div>)', "".join(tarjeta(r) for r in buenas[:CUANTAS]), s)
    s = cambia(r'(data-hasta=")[^"]*(")', todas[0]["create_time"], s)
    s = cambia(r'(<span class="gnum">)[^<]*(</span>)', f"{media:.1f}".replace(".", ","), s)
    s = cambia(r'(class="gtxt">(?:<b>)?)\d+((?:</b>)? reseñas)', str(total), s)
    # La barra de datos de arriba del todo: «5,0 ★ · en Google · 21 reseñas».
    s = cambia(r"(<div><b>)\d,\d( ★</b><span>en Google · \d+ reseñas</span>)", f"{media:.1f}".replace(".", ","), s)
    s = cambia(r"(<span>en Google · )\d+( reseñas</span>)", str(total), s)
    s = cambia(r"(>Leer las )\d+( reseñas en Google)", str(total), s)
    if s == original:
        return print("SIN CAMBIOS")
    open(PORTADA, "w", encoding="utf-8").write(s)
    nuevas = [nombre(r) for r in buenas if r["create_time"] > hasta]
    print(f"CAMBIADO: nota {media:.1f}, {total} reseñas (antes {antes}). Nuevas: {', '.join(nuevas) or 'ninguna'}")


if __name__ == "__main__":
    main()
