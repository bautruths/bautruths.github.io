#!/usr/bin/env python3
"""Genera worker.js a partir de los archivos de bautruthslab/.

Uso (desde la raíz del proyecto): python3 scripts/generar-worker.py
Vuelve a ejecutarlo si añades o quitas archivos en bautruthslab/.
Los archivos van dentro del propio Worker (no como «assets» de Cloudflare).
"""
import os

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CARPETA = os.path.join(RAIZ, "bautruthslab")
TIPOS = {".html": "text/html; charset=utf-8", ".webp": "image/webp", ".avif": "image/avif", ".jpg": "image/jpeg", ".woff2": "font/woff2",
         ".png": "image/png", ".ico": "image/x-icon", ".txt": "text/plain; charset=utf-8",
         ".xml": "application/xml; charset=utf-8"}

CABECERA = '// Página de venta de BauTruths en bautruthslab.com.\n// Worker aparte de la app: sirve los archivos de bautruthslab/ (van dentro del\n// propio Worker), las redirecciones de las direcciones antiguas y las\n// cabeceras de seguridad. Lo genera scripts/generar-worker.py: si añades o\n// quitas archivos en bautruthslab/, vuelve a ejecutarlo.\n'

RESTO = '\n// Lo que antes estaba en bautruthslab.com: el panel ahora está en\n// panel.bautruthslab.com y lo de los clientes en app.bautruthslab.com.\nconst APP = "https://app.bautruthslab.com";\nfunction destino(p) {\n  if (p === "/login") return "https://panel.bautruthslab.com/login";\n  if (["/privacidad", "/aviso-legal", "/contacto", "/alta"].includes(p) || p.startsWith("/alta/") || p.startsWith("/entreno/")) return APP + p;\n  return null;\n}\n\nconst SEGURIDAD = {\n  "X-Frame-Options": "SAMEORIGIN",\n  "Content-Security-Policy": "frame-ancestors \'self\'; object-src \'none\'; base-uri \'self\'; form-action \'self\'",\n  "X-Content-Type-Options": "nosniff",\n  "Referrer-Policy": "strict-origin-when-cross-origin",\n  "Strict-Transport-Security": "max-age=31536000; includeSubDomains",\n  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=(), usb=()",\n};\n\nexport default {\n  async fetch(req) {\n    const u = new URL(req.url);\n    if (u.hostname.endsWith("bautruthslab.com") && (u.protocol === "http:" || u.hostname.startsWith("www."))) { u.protocol = "https:"; if (u.hostname.startsWith("www.")) u.hostname = u.hostname.slice(4); return Response.redirect(u.toString(), 301); }\n    const a = destino(u.pathname);\n    if (a) return Response.redirect(a + u.search, 301);\n    if (req.method !== "GET" && req.method !== "HEAD") return new Response("Método no permitido", { status: 405, headers: { Allow: "GET, HEAD", ...SEGURIDAD } });\n    const f = ARCHIVOS[u.pathname === "/index.html" ? "/" : u.pathname];\n    if (!f) return new Response("No encontrado", { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8", ...SEGURIDAD } });\n    const [cuerpo, tipo, cache] = f;\n    return new Response(req.method === "HEAD" ? null : cuerpo, { headers: { "Content-Type": tipo, "Cache-Control": cache, ...SEGURIDAD } });\n  },\n};\n'


def cache(ext):
    if ext in (".html", ".txt", ".xml"):
        return "no-cache"
    if ext == ".woff2":
        return "public, max-age=31536000, immutable"
    return "public, max-age=604800"


def main():
    archivos = sorted(f for f in os.listdir(CARPETA) if not f.startswith(("_", ".")))
    imp, mapa = [], []
    for i, f in enumerate(archivos):
        ext = os.path.splitext(f)[1]
        if ext not in TIPOS:
            raise SystemExit("Tipo de archivo sin configurar: " + f)
        imp.append('import f%d from "./bautruthslab/%s";' % (i, f))
        ruta = "/" if f == "index.html" else "/" + f
        mapa.append('  "%s": [f%d, "%s", "%s"],' % (ruta, i, TIPOS[ext], cache(ext)))
    js = CABECERA + "\n".join(imp) + "\n\nconst ARCHIVOS = {\n" + "\n".join(mapa) + "\n};\n" + RESTO
    with open(os.path.join(RAIZ, "worker.js"), "w") as fh:
        fh.write(js)
    print("worker.js: %d archivos" % len(archivos))


if __name__ == "__main__":
    main()
