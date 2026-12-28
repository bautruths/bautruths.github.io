#!/usr/bin/env python3
"""Genera worker.js a partir de los archivos de bautruthslab/.

Uso (desde la raíz del proyecto): python3 scripts/generar-worker.py
Vuelve a ejecutarlo si añades o quitas archivos en bautruthslab/.
Las paginas .html se sirven sin extension; index.html se sirve en «/».
Los archivos van dentro del propio Worker (no como «assets» de Cloudflare).
"""
import os

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CARPETA = os.path.join(RAIZ, "bautruthslab")
TIPOS = {".html": "text/html; charset=utf-8", ".webp": "image/webp", ".avif": "image/avif", ".jpg": "image/jpeg", ".woff2": "font/woff2",
         ".png": "image/png", ".ico": "image/x-icon", ".txt": "text/plain; charset=utf-8",
         ".xml": "application/xml; charset=utf-8"}

CABECERA = '// Página de venta de BauTruths en bautruthslab.com.\n// Worker aparte de la app: sirve los archivos de bautruthslab/ (van dentro del\n// propio Worker), las redirecciones de las direcciones antiguas y las\n// cabeceras de seguridad. Lo genera scripts/generar-worker.py: si añades o\n// quitas archivos en bautruthslab/, vuelve a ejecutarlo.\n'

RESTO = '\n// Lo que antes estaba en bautruthslab.com: el panel ahora está en\n// panel.bautruthslab.com y lo de los clientes en app.bautruthslab.com.\nconst APP = "https://app.bautruthslab.com";\nfunction destino(p) {\n  if (p === "/login") return "https://panel.bautruthslab.com/login";\n  if (["/privacidad", "/aviso-legal", "/contacto", "/alta"].includes(p) || p.startsWith("/alta/") || p.startsWith("/entreno/")) return APP + p;\n  return null;\n}\n\n// Dirección que no existe: una página con salida, no un texto suelto.\nconst NO_ESTA = `<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Página no encontrada | BAUTRUTHS</title><style>body{margin:0;min-height:100vh;min-height:100dvh;display:grid;place-content:center;justify-items:center;text-align:center;padding:24px;box-sizing:border-box;background:#1d1d1f;color:#fff;font:400 18px/1.5 -apple-system,BlinkMacSystemFont,"SF Pro Display",system-ui,sans-serif}b{font-weight:800;letter-spacing:-.02em}h1{font-size:clamp(34px,9vw,60px);line-height:1.05;letter-spacing:-.04em;font-weight:800;margin:28px 0 12px}p{margin:0 0 28px;color:#a1a1a6;max-width:22em}a{background:#e0a06d;color:#1d1d1f;text-decoration:none;font-weight:600;border-radius:99px;padding:14px 28px}a:focus-visible{outline:3px solid #fff;outline-offset:3px}</style><b>BAUTRUTHS</b><h1>Esta página<br>no suma. Fuera.</h1><p>La dirección no existe o ha cambiado. Lo importante sigue en su sitio.</p><a href="/">Ir a la página principal</a></html>`;\n\nconst SEGURIDAD = {\n  "X-Frame-Options": "SAMEORIGIN",\n  "Content-Security-Policy": "frame-ancestors \'self\'; object-src \'none\'; base-uri \'self\'; form-action \'self\'",\n  "X-Content-Type-Options": "nosniff",\n  "Referrer-Policy": "strict-origin-when-cross-origin",\n  "Strict-Transport-Security": "max-age=31536000; includeSubDomains",\n  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=(), usb=()",\n};\n\nexport default {\n  async fetch(req) {\n    const u = new URL(req.url);\n    if (u.hostname.endsWith("bautruthslab.com") && (u.protocol === "http:" || u.hostname.startsWith("www."))) { u.protocol = "https:"; if (u.hostname.startsWith("www.")) u.hostname = u.hostname.slice(4); return Response.redirect(u.toString(), 301); }\n    const a = destino(u.pathname);\n    if (a) return Response.redirect(a + u.search, 301);\n    if (req.method !== "GET" && req.method !== "HEAD") return new Response("Método no permitido", { status: 405, headers: { Allow: "GET, HEAD", ...SEGURIDAD } });\n    const f = ARCHIVOS[u.pathname === "/index.html" ? "/" : u.pathname];\n    if (!f) return new Response(req.method === "HEAD" ? null : NO_ESTA, { status: 404, headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-cache", ...SEGURIDAD } });\n    const [cuerpo, tipo, cache] = f;\n    return new Response(req.method === "HEAD" ? null : cuerpo, { headers: { "Content-Type": tipo, "Cache-Control": cache, ...SEGURIDAD } });\n  },\n};\n'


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
        # Las paginas van sin .html en la direccion: /precio, no /precio.html.
        if f == "index.html":
            ruta = "/"
        elif ext == ".html":
            ruta = "/" + f[:-5]
        else:
            ruta = "/" + f
        mapa.append('  "%s": [f%d, "%s", "%s"],' % (ruta, i, TIPOS[ext], cache(ext)))
    js = CABECERA + "\n".join(imp) + "\n\nconst ARCHIVOS = {\n" + "\n".join(mapa) + "\n};\n" + RESTO
    with open(os.path.join(RAIZ, "worker.js"), "w") as fh:
        fh.write(js)
    print("worker.js: %d archivos" % len(archivos))


if __name__ == "__main__":
    main()
