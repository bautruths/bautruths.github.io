// Página de venta de BauTruths en bautruthslab.com.
// Worker aparte de la app: sirve los archivos de bautruthslab/ (van dentro del
// propio Worker), las redirecciones de las direcciones antiguas y las
// cabeceras de seguridad. Lo genera scripts/generar-worker.py: si añades o
// quitas archivos en bautruthslab/, vuelve a ejecutarlo.
import f0 from "./bautruthslab/apple-touch-icon.png";
import f1 from "./bautruthslab/archivo-latin-400-normal.woff2";
import f2 from "./bautruthslab/archivo-latin-600-normal.woff2";
import f3 from "./bautruthslab/archivo-latin-800-normal.woff2";
import f4 from "./bautruthslab/compartir.jpg";
import f5 from "./bautruthslab/favicon.ico";
import f6 from "./bautruthslab/h0.avif";
import f7 from "./bautruthslab/h0.webp";
import f8 from "./bautruthslab/h1.webp";
import f9 from "./bautruthslab/h2.webp";
import f10 from "./bautruthslab/h3.webp";
import f11 from "./bautruthslab/h4.webp";
import f12 from "./bautruthslab/index.html";
import f13 from "./bautruthslab/op1.webp";
import f14 from "./bautruthslab/op2.webp";
import f15 from "./bautruthslab/op3.webp";
import f16 from "./bautruthslab/op4.webp";
import f17 from "./bautruthslab/op6.webp";
import f18 from "./bautruthslab/res1a.webp";
import f19 from "./bautruthslab/res1b.webp";
import f20 from "./bautruthslab/res2a.webp";
import f21 from "./bautruthslab/res2b.webp";
import f22 from "./bautruthslab/robots.txt";
import f23 from "./bautruthslab/samuel.avif";
import f24 from "./bautruthslab/samuel.webp";
import f25 from "./bautruthslab/sitemap.xml";

const ARCHIVOS = {
  "/apple-touch-icon.png": [f0, "image/png", "public, max-age=604800"],
  "/archivo-latin-400-normal.woff2": [f1, "font/woff2", "public, max-age=31536000, immutable"],
  "/archivo-latin-600-normal.woff2": [f2, "font/woff2", "public, max-age=31536000, immutable"],
  "/archivo-latin-800-normal.woff2": [f3, "font/woff2", "public, max-age=31536000, immutable"],
  "/compartir.jpg": [f4, "image/jpeg", "public, max-age=604800"],
  "/favicon.ico": [f5, "image/x-icon", "public, max-age=604800"],
  "/h0.avif": [f6, "image/avif", "public, max-age=604800"],
  "/h0.webp": [f7, "image/webp", "public, max-age=604800"],
  "/h1.webp": [f8, "image/webp", "public, max-age=604800"],
  "/h2.webp": [f9, "image/webp", "public, max-age=604800"],
  "/h3.webp": [f10, "image/webp", "public, max-age=604800"],
  "/h4.webp": [f11, "image/webp", "public, max-age=604800"],
  "/": [f12, "text/html; charset=utf-8", "no-cache"],
  "/op1.webp": [f13, "image/webp", "public, max-age=604800"],
  "/op2.webp": [f14, "image/webp", "public, max-age=604800"],
  "/op3.webp": [f15, "image/webp", "public, max-age=604800"],
  "/op4.webp": [f16, "image/webp", "public, max-age=604800"],
  "/op6.webp": [f17, "image/webp", "public, max-age=604800"],
  "/res1a.webp": [f18, "image/webp", "public, max-age=604800"],
  "/res1b.webp": [f19, "image/webp", "public, max-age=604800"],
  "/res2a.webp": [f20, "image/webp", "public, max-age=604800"],
  "/res2b.webp": [f21, "image/webp", "public, max-age=604800"],
  "/robots.txt": [f22, "text/plain; charset=utf-8", "no-cache"],
  "/samuel.avif": [f23, "image/avif", "public, max-age=604800"],
  "/samuel.webp": [f24, "image/webp", "public, max-age=604800"],
  "/sitemap.xml": [f25, "application/xml; charset=utf-8", "no-cache"],
};

// Lo que antes estaba en bautruthslab.com: el panel ahora está en
// panel.bautruthslab.com y lo de los clientes en app.bautruthslab.com.
const APP = "https://app.bautruthslab.com";
function destino(p) {
  if (p === "/login") return "https://panel.bautruthslab.com/login";
  if (["/privacidad", "/aviso-legal", "/contacto", "/alta"].includes(p) || p.startsWith("/alta/") || p.startsWith("/entreno/")) return APP + p;
  return null;
}

const SEGURIDAD = {
  "X-Frame-Options": "SAMEORIGIN",
  "Content-Security-Policy": "frame-ancestors 'self'; object-src 'none'; base-uri 'self'; form-action 'self'",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
};

export default {
  async fetch(req) {
    const u = new URL(req.url);
    if (u.hostname.endsWith("bautruthslab.com") && (u.protocol === "http:" || u.hostname.startsWith("www."))) { u.protocol = "https:"; if (u.hostname.startsWith("www.")) u.hostname = u.hostname.slice(4); return Response.redirect(u.toString(), 301); }
    const a = destino(u.pathname);
    if (a) return Response.redirect(a + u.search, 301);
    if (req.method !== "GET" && req.method !== "HEAD") return new Response("Método no permitido", { status: 405, headers: { Allow: "GET, HEAD", ...SEGURIDAD } });
    const f = ARCHIVOS[u.pathname === "/index.html" ? "/" : u.pathname];
    if (!f) return new Response("No encontrado", { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8", ...SEGURIDAD } });
    const [cuerpo, tipo, cache] = f;
    return new Response(req.method === "HEAD" ? null : cuerpo, { headers: { "Content-Type": tipo, "Cache-Control": cache, ...SEGURIDAD } });
  },
};
