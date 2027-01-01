// Página de venta de BauTruths en bautruthslab.com.
// Worker aparte de la app: sirve los archivos de bautruthslab/ (van dentro del
// propio Worker), las redirecciones de las direcciones antiguas y las
// cabeceras de seguridad. Lo genera scripts/generar-worker.py: si añades o
// quitas archivos en bautruthslab/, vuelve a ejecutarlo.
import f0 from "./bautruthslab/apple-touch-icon.png";
import f1 from "./bautruthslab/archivo-latin-400-normal.woff2";
import f2 from "./bautruthslab/archivo-latin-600-normal.woff2";
import f3 from "./bautruthslab/archivo-latin-800-normal.woff2";
import f4 from "./bautruthslab/barlow-condensed-latin-600-normal.woff2";
import f5 from "./bautruthslab/barlow-condensed-latin-700-normal.woff2";
import f6 from "./bautruthslab/compartir.jpg";
import f7 from "./bautruthslab/cuanto-cuesta-un-entrenador-personal-online.html";
import f8 from "./bautruthslab/favicon.ico";
import f9 from "./bautruthslab/h0.avif";
import f10 from "./bautruthslab/h0.webp";
import f11 from "./bautruthslab/h1.avif";
import f12 from "./bautruthslab/h1.webp";
import f13 from "./bautruthslab/h2.avif";
import f14 from "./bautruthslab/h2.webp";
import f15 from "./bautruthslab/h3.avif";
import f16 from "./bautruthslab/h3.webp";
import f17 from "./bautruthslab/h4.avif";
import f18 from "./bautruthslab/h4.webp";
import f19 from "./bautruthslab/index.html";
import f20 from "./bautruthslab/llms.txt";
import f21 from "./bautruthslab/merece-la-pena-un-entrenador-personal-online.html";
import f22 from "./bautruthslab/no-veo-resultados-en-el-gimnasio.html";
import f23 from "./bautruthslab/op1.avif";
import f24 from "./bautruthslab/op1.webp";
import f25 from "./bautruthslab/op2.avif";
import f26 from "./bautruthslab/op2.webp";
import f27 from "./bautruthslab/op3.webp";
import f28 from "./bautruthslab/op4.avif";
import f29 from "./bautruthslab/op4.webp";
import f30 from "./bautruthslab/op6.avif";
import f31 from "./bautruthslab/op6.webp";
import f32 from "./bautruthslab/plex-mono-latin-600-normal.woff2";
import f33 from "./bautruthslab/res1a.avif";
import f34 from "./bautruthslab/res1a.webp";
import f35 from "./bautruthslab/res1b.avif";
import f36 from "./bautruthslab/res1b.webp";
import f37 from "./bautruthslab/res2a.avif";
import f38 from "./bautruthslab/res2a.webp";
import f39 from "./bautruthslab/res2b.avif";
import f40 from "./bautruthslab/res2b.webp";
import f41 from "./bautruthslab/robots.txt";
import f42 from "./bautruthslab/samuel.avif";
import f43 from "./bautruthslab/samuel.webp";
import f44 from "./bautruthslab/sitemap.xml";
import f45 from "./bautruthslab/volver-al-gimnasio-despues-de-una-lumbalgia.html";

const ARCHIVOS = {
  "/apple-touch-icon.png": [f0, "image/png", "public, max-age=604800"],
  "/archivo-latin-400-normal.woff2": [f1, "font/woff2", "public, max-age=31536000, immutable"],
  "/archivo-latin-600-normal.woff2": [f2, "font/woff2", "public, max-age=31536000, immutable"],
  "/archivo-latin-800-normal.woff2": [f3, "font/woff2", "public, max-age=31536000, immutable"],
  "/barlow-condensed-latin-600-normal.woff2": [f4, "font/woff2", "public, max-age=31536000, immutable"],
  "/barlow-condensed-latin-700-normal.woff2": [f5, "font/woff2", "public, max-age=31536000, immutable"],
  "/compartir.jpg": [f6, "image/jpeg", "public, max-age=604800"],
  "/cuanto-cuesta-un-entrenador-personal-online": [f7, "text/html; charset=utf-8", "no-cache"],
  "/favicon.ico": [f8, "image/x-icon", "public, max-age=604800"],
  "/h0.avif": [f9, "image/avif", "public, max-age=604800"],
  "/h0.webp": [f10, "image/webp", "public, max-age=604800"],
  "/h1.avif": [f11, "image/avif", "public, max-age=604800"],
  "/h1.webp": [f12, "image/webp", "public, max-age=604800"],
  "/h2.avif": [f13, "image/avif", "public, max-age=604800"],
  "/h2.webp": [f14, "image/webp", "public, max-age=604800"],
  "/h3.avif": [f15, "image/avif", "public, max-age=604800"],
  "/h3.webp": [f16, "image/webp", "public, max-age=604800"],
  "/h4.avif": [f17, "image/avif", "public, max-age=604800"],
  "/h4.webp": [f18, "image/webp", "public, max-age=604800"],
  "/": [f19, "text/html; charset=utf-8", "no-cache"],
  "/llms.txt": [f20, "text/plain; charset=utf-8", "no-cache"],
  "/merece-la-pena-un-entrenador-personal-online": [f21, "text/html; charset=utf-8", "no-cache"],
  "/no-veo-resultados-en-el-gimnasio": [f22, "text/html; charset=utf-8", "no-cache"],
  "/op1.avif": [f23, "image/avif", "public, max-age=604800"],
  "/op1.webp": [f24, "image/webp", "public, max-age=604800"],
  "/op2.avif": [f25, "image/avif", "public, max-age=604800"],
  "/op2.webp": [f26, "image/webp", "public, max-age=604800"],
  "/op3.webp": [f27, "image/webp", "public, max-age=604800"],
  "/op4.avif": [f28, "image/avif", "public, max-age=604800"],
  "/op4.webp": [f29, "image/webp", "public, max-age=604800"],
  "/op6.avif": [f30, "image/avif", "public, max-age=604800"],
  "/op6.webp": [f31, "image/webp", "public, max-age=604800"],
  "/plex-mono-latin-600-normal.woff2": [f32, "font/woff2", "public, max-age=31536000, immutable"],
  "/res1a.avif": [f33, "image/avif", "public, max-age=604800"],
  "/res1a.webp": [f34, "image/webp", "public, max-age=604800"],
  "/res1b.avif": [f35, "image/avif", "public, max-age=604800"],
  "/res1b.webp": [f36, "image/webp", "public, max-age=604800"],
  "/res2a.avif": [f37, "image/avif", "public, max-age=604800"],
  "/res2a.webp": [f38, "image/webp", "public, max-age=604800"],
  "/res2b.avif": [f39, "image/avif", "public, max-age=604800"],
  "/res2b.webp": [f40, "image/webp", "public, max-age=604800"],
  "/robots.txt": [f41, "text/plain; charset=utf-8", "no-cache"],
  "/samuel.avif": [f42, "image/avif", "public, max-age=604800"],
  "/samuel.webp": [f43, "image/webp", "public, max-age=604800"],
  "/sitemap.xml": [f44, "application/xml; charset=utf-8", "no-cache"],
  "/volver-al-gimnasio-despues-de-una-lumbalgia": [f45, "text/html; charset=utf-8", "no-cache"],
};

// Lo que antes estaba en bautruthslab.com: el panel ahora está en
// panel.bautruthslab.com y lo de los clientes en app.bautruthslab.com.
const APP = "https://app.bautruthslab.com";
function destino(p) {
  if (p === "/login") return "https://panel.bautruthslab.com/login";
  if (["/privacidad", "/aviso-legal", "/contacto", "/alta"].includes(p) || p.startsWith("/alta/") || p.startsWith("/entreno/")) return APP + p;
  return null;
}

// Dirección que no existe: una página con salida, no un texto suelto.
const NO_ESTA = `<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Página no encontrada | BAUTRUTHS</title><style>body{margin:0;min-height:100vh;min-height:100dvh;display:grid;place-content:center;justify-items:center;text-align:center;padding:24px;box-sizing:border-box;background:#1d1d1f;color:#fff;font:400 18px/1.5 -apple-system,BlinkMacSystemFont,"SF Pro Display",system-ui,sans-serif}b{font-weight:800;letter-spacing:-.02em}h1{font-size:clamp(34px,9vw,60px);line-height:1.05;letter-spacing:-.04em;font-weight:800;margin:28px 0 12px}p{margin:0 0 28px;color:#a1a1a6;max-width:22em}a{background:#e0a06d;color:#1d1d1f;text-decoration:none;font-weight:600;border-radius:99px;padding:14px 28px}a:focus-visible{outline:3px solid #fff;outline-offset:3px}</style><b>BAUTRUTHS</b><h1>Esta página<br>no suma. Fuera.</h1><p>La dirección no existe o ha cambiado. Lo importante sigue en su sitio.</p><a href="/">Ir a la página principal</a></html>`;

const SEGURIDAD = {
  "X-Frame-Options": "SAMEORIGIN",
  "Content-Security-Policy": "frame-ancestors 'self'; object-src 'none'; base-uri 'self'; form-action 'self'",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
};


// Aviso a Meta de que alguien ha pulsado WhatsApp viniendo de un anuncio, para
// que aprenda a quién enseñarlo. Se manda desde aquí, no desde el navegador:
// así no hace falta ningún rastreador ni guardar nada en el móvil de nadie.
// Lo único que viaja es la marca que Meta misma pone en el enlace del anuncio
// (fbclid). Sin el número del píxel y su clave en el Worker, no hace nada.
async function conversion(req, env) {
  const vacio = new Response(null, { status: 204, headers: SEGURIDAD });
  if (!env || !env.META_PIXEL || !env.META_TOKEN) return vacio;
  const o = req.headers.get("Origin");
  if (o && o !== "https://bautruthslab.com") return vacio;
  let d;
  try { d = await req.json(); } catch { return vacio; }
  const id = String(d && d.fbclid || "");
  if (!/^[A-Za-z0-9_-]{5,200}$/.test(id)) return vacio;
  const seg = Math.floor(Date.now() / 1000);
  const llego = Number(d.t);
  const clic = Number.isFinite(llego) && llego > 16e11 && llego <= Date.now() ? Math.floor(llego / 1000) : seg;
  const evento = String(d.id || "").slice(0, 64) || crypto.randomUUID();
  const cuerpo = { data: [{ event_name: "Contact", event_time: seg, event_id: evento, action_source: "website",
    event_source_url: "https://bautruthslab.com/", user_data: { fbc: "fb.1." + clic + "." + id } }] };
  try {
    await fetch("https://graph.facebook.com/v21.0/" + env.META_PIXEL + "/events?access_token=" + encodeURIComponent(env.META_TOKEN),
      { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(cuerpo) });
  } catch { /* si Meta falla, no se rompe nada */ }
  return vacio;
}

export default {
  async fetch(req, env) {
    const u = new URL(req.url);
    if (u.hostname.endsWith("bautruthslab.com") && (u.protocol === "http:" || u.hostname.startsWith("www."))) { u.protocol = "https:"; if (u.hostname.startsWith("www.")) u.hostname = u.hostname.slice(4); return Response.redirect(u.toString(), 301); }
    const a = destino(u.pathname);
    if (a) return Response.redirect(a + u.search, 301);
    if (u.pathname === "/c" && req.method === "POST") return conversion(req, env);
    if (req.method !== "GET" && req.method !== "HEAD") return new Response("Método no permitido", { status: 405, headers: { Allow: "GET, HEAD", ...SEGURIDAD } });
    const f = ARCHIVOS[u.pathname === "/index.html" ? "/" : u.pathname];
    if (!f) return new Response(req.method === "HEAD" ? null : NO_ESTA, { status: 404, headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-cache", ...SEGURIDAD } });
    const [cuerpo, tipo, cache] = f;
    return new Response(req.method === "HEAD" ? null : cuerpo, { headers: { "Content-Type": tipo, "Cache-Control": cache, ...SEGURIDAD } });
  },
};
