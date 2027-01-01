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
import f45 from "./bautruthslab/t-1gT2UlTExXc.webp";
import f46 from "./bautruthslab/t-3VHV8k9KXII.webp";
import f47 from "./bautruthslab/t-4ZzGl9k8hNU.webp";
import f48 from "./bautruthslab/t-9JabJ4NSSxQ.webp";
import f49 from "./bautruthslab/t-FKD7gDKlbvY.webp";
import f50 from "./bautruthslab/t-GKgQZoyXsmM.webp";
import f51 from "./bautruthslab/t-JFkbMG7pGBw.webp";
import f52 from "./bautruthslab/t-KGjQ-WekUu4.webp";
import f53 from "./bautruthslab/t-KsPCb4jkELA.webp";
import f54 from "./bautruthslab/t-OjB1m_5cXYU.webp";
import f55 from "./bautruthslab/t-Phne_qrlqiM.webp";
import f56 from "./bautruthslab/t-SqRiUm6BPbQ.webp";
import f57 from "./bautruthslab/t-SztByMDnA-E.webp";
import f58 from "./bautruthslab/t-VtghPUsNTKQ.webp";
import f59 from "./bautruthslab/t-_3wBniRgxWk.webp";
import f60 from "./bautruthslab/t-g3SM8dS1pVo.webp";
import f61 from "./bautruthslab/t-jiRnsY03R7I.webp";
import f62 from "./bautruthslab/t-mrp8qdIr3b8.webp";
import f63 from "./bautruthslab/t-o0A_aRI3ypE.webp";
import f64 from "./bautruthslab/t-uj5Zv6E7yys.webp";
import f65 from "./bautruthslab/t-xQTom6TnMtY.webp";
import f66 from "./bautruthslab/t-zW3Y0PvbQes.webp";
import f67 from "./bautruthslab/tecnica.html";
import f68 from "./bautruthslab/volver-al-gimnasio-despues-de-una-lumbalgia.html";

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
  "/t-1gT2UlTExXc.webp": [f45, "image/webp", "public, max-age=604800"],
  "/t-3VHV8k9KXII.webp": [f46, "image/webp", "public, max-age=604800"],
  "/t-4ZzGl9k8hNU.webp": [f47, "image/webp", "public, max-age=604800"],
  "/t-9JabJ4NSSxQ.webp": [f48, "image/webp", "public, max-age=604800"],
  "/t-FKD7gDKlbvY.webp": [f49, "image/webp", "public, max-age=604800"],
  "/t-GKgQZoyXsmM.webp": [f50, "image/webp", "public, max-age=604800"],
  "/t-JFkbMG7pGBw.webp": [f51, "image/webp", "public, max-age=604800"],
  "/t-KGjQ-WekUu4.webp": [f52, "image/webp", "public, max-age=604800"],
  "/t-KsPCb4jkELA.webp": [f53, "image/webp", "public, max-age=604800"],
  "/t-OjB1m_5cXYU.webp": [f54, "image/webp", "public, max-age=604800"],
  "/t-Phne_qrlqiM.webp": [f55, "image/webp", "public, max-age=604800"],
  "/t-SqRiUm6BPbQ.webp": [f56, "image/webp", "public, max-age=604800"],
  "/t-SztByMDnA-E.webp": [f57, "image/webp", "public, max-age=604800"],
  "/t-VtghPUsNTKQ.webp": [f58, "image/webp", "public, max-age=604800"],
  "/t-_3wBniRgxWk.webp": [f59, "image/webp", "public, max-age=604800"],
  "/t-g3SM8dS1pVo.webp": [f60, "image/webp", "public, max-age=604800"],
  "/t-jiRnsY03R7I.webp": [f61, "image/webp", "public, max-age=604800"],
  "/t-mrp8qdIr3b8.webp": [f62, "image/webp", "public, max-age=604800"],
  "/t-o0A_aRI3ypE.webp": [f63, "image/webp", "public, max-age=604800"],
  "/t-uj5Zv6E7yys.webp": [f64, "image/webp", "public, max-age=604800"],
  "/t-xQTom6TnMtY.webp": [f65, "image/webp", "public, max-age=604800"],
  "/t-zW3Y0PvbQes.webp": [f66, "image/webp", "public, max-age=604800"],
  "/tecnica": [f67, "text/html; charset=utf-8", "no-cache"],
  "/volver-al-gimnasio-despues-de-una-lumbalgia": [f68, "text/html; charset=utf-8", "no-cache"],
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

// Alta en la lista de correo. Lo unico que se guarda es el correo que la
// persona escribe, de donde venia y en que pagina lo dejo. Va de aqui a
// Supabase, nunca desde el navegador: asi la clave no viaja al movil de nadie
// y no hace falta ninguna cookie. Sin SUPA_URL y SUPA_KEY puestas en el
// Worker, contesta 503 y el formulario avisa de que no ha podido guardarlo.
async function suscribir(req, env) {
  const cab = { "Content-Type": "application/json; charset=utf-8", ...SEGURIDAD };
  const fallo = (c) => new Response(JSON.stringify({ ok: false }), { status: c, headers: cab });
  if (!env || !env.SUPA_URL || !env.SUPA_KEY) return fallo(503);
  const o = req.headers.get("Origin");
  if (o && o !== "https://bautruthslab.com") return fallo(403);
  let d;
  try { d = await req.json(); } catch { return fallo(400); }
  const email = String((d && d.email) || "").trim().toLowerCase();
  if (email.length < 6 || email.length > 254 || !/^[^ @]+@[^ @]+[.][^ @]{2,}$/.test(email)) return fallo(400);
  const limpio = (v, n) => String(v || "").replace(/[^a-zA-Z0-9/_-]/g, "").slice(0, n) || null;
  const fila = { email, origen: limpio(d.origen, 30), pagina: limpio(d.pagina, 60) };
  let r;
  try {
    r = await fetch(env.SUPA_URL.replace(/[/]+$/, "") + "/rest/v1/suscriptores", {
      method: "POST",
      headers: { apikey: env.SUPA_KEY, Authorization: "Bearer " + env.SUPA_KEY,
        "Content-Type": "application/json", Prefer: "return=minimal" },
      body: JSON.stringify(fila),
    });
  } catch { return fallo(502); }
  if (r.status === 201 || r.status === 200 || r.status === 204) return new Response(null, { status: 204, headers: SEGURIDAD });
  if (r.status === 409) return fallo(409);   // ese correo ya estaba
  return fallo(502);
}

// Antes de ensenar el formulario de la lista, la pagina pregunta aqui si se
// puede guardar de verdad. No basta con que las claves esten puestas: el 1 de
// enero la tabla no existia, esto contesto que si, y se pidio un correo que se
// perdio. Ahora se le pregunta a Supabase, sin leer ni escribir ningun dato.
async function semaforo(env) {
  const cab = { "Cache-Control": "no-store", ...SEGURIDAD };
  if (!env || !env.SUPA_URL || !env.SUPA_KEY) return new Response(null, { status: 503, headers: cab });
  let r;
  try {
    r = await fetch(env.SUPA_URL.replace(/[/]+$/, "") + "/rest/v1/suscriptores?select=email&limit=1", {
      method: "HEAD",
      headers: { apikey: env.SUPA_KEY, Authorization: "Bearer " + env.SUPA_KEY },
    });
  } catch { return new Response(null, { status: 503, headers: cab }); }
  return new Response(null, { status: r.ok ? 200 : 503, headers: cab });
}

// Instagram: cuando alguien comenta una palabra en un reel, le llega por
// privado el mensaje que Samuel tenga escrito para esa palabra. Es la via
// oficial de Meta (respuesta privada a un comentario): un solo mensaje por
// comentario y hasta 7 dias despues. No hace falta que esa persona haya
// escrito antes. Los mensajes los escribe Samuel; aqui no se genera texto.
// Sin IG_SECRET, IG_TOKEN, IG_ID e IG_REGLAS puestas en el Worker, no hace nada.

// Quita tildes y signos para que "rutina!" y "RUTINA" valgan lo mismo.
// Los acentos se quitan, no se cambian por un espacio: si no, "tecnica"
// se partia en "te cnica" y no encajaba con nada. El rango se arma con
// fromCharCode para no meter barras invertidas en esta cadena.
const IG_TILDES = new RegExp("[" + String.fromCharCode(768) + "-" + String.fromCharCode(879) + "]", "g");
function igLlano(t) {
  return String(t || "").toLowerCase().normalize("NFD").replace(IG_TILDES, "")
    .replace(/[^a-z0-9 ]+/g, " ").replace(/ +/g, " ").trim();
}

// La firma que manda Meta. Si no cuadra, el aviso no es suyo.
async function igFirmaVale(crudo, firma, secreto) {
  if (!firma || firma.slice(0, 7) !== "sha256=") return false;
  const cod = new TextEncoder();
  const k = await crypto.subtle.importKey("raw", cod.encode(secreto), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const s = await crypto.subtle.sign("HMAC", k, cod.encode(crudo));
  const mio = "sha256=" + Array.from(new Uint8Array(s)).map((b) => b.toString(16).padStart(2, "0")).join("");
  if (mio.length !== firma.length) return false;
  let d = 0;
  for (let i = 0; i < mio.length; i++) d |= mio.charCodeAt(i) ^ firma.charCodeAt(i);
  return d === 0;
}

// Las reglas: [{"p":["plan","rutina"],"m":"lo que le llega"}]. La primera que
// encaje gana, asi que el orden importa. Busca la palabra entera, no un trozo.
function igQueMando(texto, reglas) {
  const t = " " + igLlano(texto) + " ";
  for (const r of reglas) {
    for (const p of (r.p || [])) {
      const llana = igLlano(p);
      if (llana && t.indexOf(" " + llana + " ") >= 0) return r.m || "";
    }
  }
  return null;
}

// Deja constancia en Supabase. Sirve para dos cosas: que no se mande dos veces
// el mismo comentario (Meta reintenta), y para saber que palabra funciona.
async function igApunta(env, fila) {
  if (!env.SUPA_URL || !env.SUPA_KEY) return true;  // sin base de datos, se manda igual
  try {
    const r = await fetch(env.SUPA_URL.replace(/[/]+$/, "") + "/rest/v1/ig_respondidos", {
      method: "POST",
      headers: { apikey: env.SUPA_KEY, Authorization: "Bearer " + env.SUPA_KEY,
        "Content-Type": "application/json", Prefer: "return=minimal" },
      body: JSON.stringify(fila),
    });
    return r.status !== 409;   // 409 = ese comentario ya estaba respondido
  } catch { return true; }
}

async function igResponder(env, aviso) {
  const v = aviso && aviso.value;
  if (!v || !v.id) return;
  if (v.from && String(v.from.id) === String(env.IG_ID)) return;   // un comentario suyo, no
  let reglas;
  try { reglas = JSON.parse(env.IG_REGLAS); } catch { return; }
  if (!Array.isArray(reglas)) return;
  const texto = igQueMando(v.text, reglas);
  if (!texto) return;
  const nuevo = await igApunta(env, { comentario: String(v.id).slice(0, 80),
    usuario: String((v.from && v.from.username) || "").slice(0, 40),
    palabra: igLlano(v.text).slice(0, 120) });
  if (!nuevo) return;
  try {
    await fetch("https://graph.instagram.com/v27.0/" + env.IG_ID + "/messages", {
      method: "POST",
      headers: { Authorization: "Bearer " + env.IG_TOKEN, "Content-Type": "application/json" },
      body: JSON.stringify({ recipient: { comment_id: String(v.id) }, message: { text: texto.slice(0, 900) } }),
    });
  } catch { /* si Instagram falla, ni se reintenta ni se rompe nada */ }
}

// Saludo a quien escribe por PRIMERA vez (un DM suyo, o una respuesta a una
// historia). Instagram no avisa de los seguidores nuevos: esto es lo mas
// parecido que existe y ademas llega a gente que ya ha dado un paso.
// Solo salta fuera del horario de IG_HORARIO ("9-22"), para no pisar a Samuel
// cuando puede contestar el. Sin IG_HORARIO e IG_SALUDO no salta nunca.
function igEsHoraDeSaludar(env) {
  const h = String(env.IG_HORARIO || "").split("-");
  if (h.length !== 2) return false;
  const desde = parseInt(h[0], 10), hasta = parseInt(h[1], 10);
  if (!(desde >= 0 && desde <= 24 && hasta >= 0 && hasta <= 24)) return false;
  let ahora;
  try {
    ahora = parseInt(new Intl.DateTimeFormat("es-ES",
      { timeZone: "Europe/Madrid", hour: "numeric", hour12: false }).format(new Date()), 10);
  } catch { return false; }
  if (!(ahora >= 0 && ahora <= 23)) return false;
  // Dentro de su horario contesta el; fuera, saluda la maquina.
  const despierto = desde <= hasta ? (ahora >= desde && ahora < hasta) : (ahora >= desde || ahora < hasta);
  return !despierto;
}

async function igSaludar(env, m) {
  if (!m || !m.sender || !m.sender.id) return;
  const quien = String(m.sender.id);
  if (quien === String(env.IG_ID)) return;               // lo mando el
  const msj = m.message;
  if (!msj || msj.is_echo || msj.is_deleted || msj.is_self) return;
  // Meta dice si esta persona viene de un anuncio, y de cual. A un lead
  // pagado se le contesta a cualquier hora: ha costado dinero traerlo.
  const ref = msj.referral || m.referral;
  const anuncio = ref && (ref.source === "ADS" || ref.ad_id) ? String(ref.ad_id || "si") : null;
  const texto = anuncio ? (env.IG_SALUDO_ANUNCIO || env.IG_SALUDO) : env.IG_SALUDO;
  if (!texto) return;
  if (!anuncio && !igEsHoraDeSaludar(env)) return;
  // Una sola vez por persona en la vida. Si ya esta apuntada, silencio.
  if (!env.SUPA_URL || !env.SUPA_KEY) return;            // sin memoria no se arriesga a repetir
  let r;
  try {
    r = await fetch(env.SUPA_URL.replace(/[/]+$/, "") + "/rest/v1/ig_saludados", {
      method: "POST",
      headers: { apikey: env.SUPA_KEY, Authorization: "Bearer " + env.SUPA_KEY,
        "Content-Type": "application/json", Prefer: "return=minimal" },
      body: JSON.stringify({ persona: quien.slice(0, 60),
        anuncio: anuncio ? anuncio.slice(0, 40) : null,
        marca: ref && ref.ref ? String(ref.ref).slice(0, 40) : null }),
    });
  } catch { return; }
  if (r.status === 409 || !(r.status === 201 || r.status === 200 || r.status === 204)) return;
  try {
    await fetch("https://graph.instagram.com/v27.0/" + env.IG_ID + "/messages", {
      method: "POST",
      headers: { Authorization: "Bearer " + env.IG_TOKEN, "Content-Type": "application/json" },
      body: JSON.stringify({ recipient: { id: quien }, message: { text: String(texto).slice(0, 900) } }),
    });
  } catch { /* si falla, no pasa nada: Samuel lo vera en su bandeja igual */ }
}
async function instagram(req, env, ctx, u) {
  // Meta comprueba la direccion una vez, al darla de alta.
  if (req.method === "GET" || req.method === "HEAD") {
    const reto = u.searchParams.get("hub.challenge");
    const vale = env && env.IG_VERIFY && u.searchParams.get("hub.mode") === "subscribe"
      && u.searchParams.get("hub.verify_token") === env.IG_VERIFY;
    return new Response(vale ? reto : null, { status: vale ? 200 : 403,
      headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store", ...SEGURIDAD } });
  }
  if (req.method !== "POST") return new Response(null, { status: 405, headers: { Allow: "GET, POST", ...SEGURIDAD } });
  // A Meta se le contesta rapido siempre, o reintenta.
  const ok = new Response("EVENT_RECEIVED", { status: 200, headers: SEGURIDAD });
  if (!env || !env.IG_SECRET || !env.IG_TOKEN || !env.IG_ID || !env.IG_REGLAS) return ok;
  const crudo = await req.text();
  if (!(await igFirmaVale(crudo, req.headers.get("X-Hub-Signature-256"), env.IG_SECRET)))
    return new Response(null, { status: 403, headers: SEGURIDAD });
  let d;
  try { d = JSON.parse(crudo); } catch { return ok; }
  if (!d || d.object !== "instagram" || !Array.isArray(d.entry)) return ok;
  const trabajo = [];
  for (const e of d.entry) {
    // Segun la configuracion, el aviso viene suelto en entry o dentro de changes.
    const avisos = Array.isArray(e.changes) ? e.changes : (e.field ? [e] : []);
    for (const a of avisos) if (a.field === "comments") trabajo.push(igResponder(env, a));
    // Los mensajes vienen en su propio array, no en changes.
    if (Array.isArray(e.messaging)) for (const m of e.messaging) trabajo.push(igSaludar(env, m));
  }
  if (trabajo.length) {
    const todo = Promise.all(trabajo);
    if (ctx && ctx.waitUntil) ctx.waitUntil(todo); else await todo;
  }
  return ok;
}

export default {
  async fetch(req, env, ctx) {
    const u = new URL(req.url);
    if (u.hostname.endsWith("bautruthslab.com") && (u.protocol === "http:" || u.hostname.startsWith("www."))) { u.protocol = "https:"; if (u.hostname.startsWith("www.")) u.hostname = u.hostname.slice(4); return Response.redirect(u.toString(), 301); }
    const a = destino(u.pathname);
    if (a) return Response.redirect(a + u.search, 301);
    if (u.pathname === "/c" && req.method === "POST") return conversion(req, env);
    if (u.pathname === "/s" && req.method === "POST") return suscribir(req, env);
    if (u.pathname === "/ig") return instagram(req, env, ctx, u);
    if (u.pathname === "/s" && (req.method === "GET" || req.method === "HEAD")) return semaforo(env);
    if (req.method !== "GET" && req.method !== "HEAD") return new Response("Método no permitido", { status: 405, headers: { Allow: "GET, HEAD", ...SEGURIDAD } });
    const f = ARCHIVOS[u.pathname === "/index.html" ? "/" : u.pathname];
    if (!f) return new Response(req.method === "HEAD" ? null : NO_ESTA, { status: 404, headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-cache", ...SEGURIDAD } });
    const [cuerpo, tipo, cache] = f;
    return new Response(req.method === "HEAD" ? null : cuerpo, { headers: { "Content-Type": tipo, "Cache-Control": cache, ...SEGURIDAD } });
  },
};
