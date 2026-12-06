const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const { renderLayout, origin } = require("./src/layout");
const { getPage, notFoundPage } = require("./src/pages");

const publicRoot = path.join(__dirname, "public");
const dataDir = process.env.DATA_DIR || path.join(__dirname, "data");
const port = Number(process.env.PORT || 3000);
const routes = ["/", "/q1", "/t1", "/compare", "/primeflow", "/support", "/support/warranty", "/support/downloads", "/support/faq", "/contact", "/about", "/privacy", "/terms", "/accessibility"];
const legacyRoutes = new Map([
  ["/index.html", "/"], ["/q1.html", "/q1"], ["/productinfo4.html", "/q1"], ["/product_spec4.html", "/q1#specs"],
  ["/t1.html", "/t1"], ["/productinfo1.html", "/t1"], ["/productinfo5.html", "/t1"], ["/product_spec1.html", "/t1#specs"],
  ["/service.html", "/support"], ["/servicebx.html", "/support/warranty"], ["/download.html", "/support/downloads"],
  ["/servicety.html", "/contact#visit"], ["/contact.html", "/contact"], ["/about.html", "/about"],
  ["/legal.html", "/privacy"], ["/privacy.html", "/privacy"], ["/search.html", "/support/faq"],
  ["/news.html", "/about"], ["/allNews.html", "/about"], ["/construction.html", "/contact"]
]);
const mimeTypes = {
  ".css": "text/css; charset=utf-8", ".js": "application/javascript; charset=utf-8", ".svg": "image/svg+xml",
  ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".ico": "image/x-icon",
  ".woff2": "font/woff2", ".txt": "text/plain; charset=utf-8", ".pdf": "application/pdf"
};
const rateLimits = new Map();

function securityHeaders(contentType = "text/html; charset=utf-8") {
  return {
    "Content-Type": contentType,
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "DENY",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=()",
    "Content-Security-Policy": "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'"
  };
}

function send(res, status, body, headers = {}) {
  const payload = Buffer.isBuffer(body) ? body : Buffer.from(body);
  res.writeHead(status, { ...securityHeaders(), "Content-Length": payload.length, ...headers });
  res.end(payload);
}

function sendJson(res, status, value) {
  send(res, status, JSON.stringify(value), { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
}

function redirect(res, location, status = 301) {
  res.writeHead(status, { Location: location, "Cache-Control": "public, max-age=3600" });
  res.end();
}

async function serveStatic(req, res, pathname) {
  let decoded;
  try { decoded = decodeURIComponent(pathname); } catch { return false; }
  if (decoded.includes("\0") || decoded.includes("\\")) return false;
  const relative = path.posix.normalize(decoded).replace(/^\/+/, "");
  const filePath = path.resolve(publicRoot, relative);
  if (filePath !== publicRoot && !filePath.startsWith(`${publicRoot}${path.sep}`)) return false;
  let stats;
  try { stats = await fs.promises.stat(filePath); } catch { return false; }
  if (!stats.isFile()) return false;
  const extension = path.extname(filePath).toLowerCase();
  const contentType = mimeTypes[extension] || "application/octet-stream";
  const cache = extension === ".css" || extension === ".js" ? "public, max-age=3600" : "public, max-age=86400";
  res.writeHead(200, { ...securityHeaders(contentType), "Content-Length": stats.size, "Cache-Control": cache });
  if (req.method === "HEAD") { res.end(); return true; }
  const stream = fs.createReadStream(filePath);
  stream.on("error", () => res.destroy());
  stream.pipe(res);
  return true;
}

function sitemap() {
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map(route => `  <url><loc>${origin}${route === "/" ? "/" : route}</loc><changefreq>${route === "/" ? "weekly" : "monthly"}</changefreq><priority>${route === "/" ? "1.0" : route === "/q1" || route === "/t1" ? "0.9" : "0.7"}</priority></url>`).join("\n")}\n</urlset>\n`;
}

function clean(value, maxLength) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function validateEnquiry(input) {
  const enquiry = {
    name: clean(input.name, 100),
    email: clean(input.email, 254).toLowerCase(),
    phone: clean(input.phone, 30),
    state: clean(input.state, 50),
    topic: clean(input.topic, 50),
    product: clean(input.product, 50),
    message: clean(input.message, 3000),
    consent: clean(input.consent, 10)
  };
  const states = ["Australian Capital Territory", "New South Wales", "Victoria", "Queensland", "South Australia", "Western Australia", "Tasmania", "Northern Territory", "Outside Australia"];
  const topics = ["Product enquiry", "Support", "Documentation", "Book a visit", "Partnership", "Privacy request", "Other"];
  const products = ["", "Q1", "Q1 Explorer Edition", "T1", "T1 Pro", "PrimeFLOW"];
  if (enquiry.name.length < 2) return { message: "Please enter your full name." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(enquiry.email)) return { message: "Please enter a valid email address." };
  if (enquiry.phone && !/^[+()\d\s.-]{7,30}$/.test(enquiry.phone)) return { message: "Please enter a valid phone number or leave it blank." };
  if (!states.includes(enquiry.state)) return { message: "Please select your state or territory." };
  if (!topics.includes(enquiry.topic)) return { message: "Please select an enquiry type." };
  if (!products.includes(enquiry.product)) return { message: "Please select a valid product." };
  if (enquiry.message.length < 10) return { message: "Please include at least 10 characters in your message." };
  if (enquiry.consent !== "yes") return { message: "Please confirm that you have read the privacy policy." };
  return { enquiry };
}

function isRateLimited(ip) {
  const now = Date.now();
  const windowMs = 10 * 60 * 1000;
  const recent = (rateLimits.get(ip) || []).filter(time => now - time < windowMs);
  if (recent.length >= 5) { rateLimits.set(ip, recent); return true; }
  recent.push(now);
  rateLimits.set(ip, recent);
  if (rateLimits.size > 1000) {
    for (const [key, times] of rateLimits) if (!times.length || now - times[times.length - 1] > windowMs) rateLimits.delete(key);
  }
  return false;
}

async function receiveEnquiry(req, res) {
  const ip = req.socket.remoteAddress || "unknown";
  if (isRateLimited(ip)) return sendJson(res, 429, { message: "Too many enquiries have been sent from this connection. Please wait ten minutes and try again." });
  if (!/^application\/json(?:\s*;|$)/.test(req.headers["content-type"] || "")) return sendJson(res, 415, { message: "Please submit the website form using JSON." });
  let size = 0;
  const chunks = [];
  try {
    for await (const chunk of req) {
      size += chunk.length;
      if (size > 32768) { sendJson(res, 413, { message: "The enquiry is too large. Please shorten your message." }); return; }
      chunks.push(chunk);
    }
  } catch { return sendJson(res, 400, { message: "The enquiry could not be read. Please try again." }); }
  let input;
  try { input = JSON.parse(Buffer.concat(chunks).toString("utf8")); } catch { return sendJson(res, 400, { message: "The enquiry was not valid JSON. Please try again." }); }
  if (!input || typeof input !== "object" || Array.isArray(input)) return sendJson(res, 400, { message: "Please complete all required fields." });
  if (clean(input.website, 200)) return sendJson(res, 201, { reference: `PB-${Date.now().toString(36).toUpperCase()}` });
  const result = validateEnquiry(input);
  if (!result.enquiry) return sendJson(res, 422, result);
  const now = new Date();
  const reference = `PB-${now.toISOString().slice(0, 10).replaceAll("-", "")}-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;
  const record = { reference, receivedAt: now.toISOString(), ...result.enquiry };
  try {
    await fs.promises.mkdir(dataDir, { recursive: true, mode: 0o700 });
    await fs.promises.appendFile(path.join(dataDir, "enquiries.jsonl"), `${JSON.stringify(record)}\n`, { encoding: "utf8", mode: 0o600 });
    sendJson(res, 201, { reference });
  } catch (error) {
    console.error("Unable to save enquiry", error.message);
    sendJson(res, 503, { message: "We could not save your enquiry right now. Please try again shortly." });
  }
}

const server = http.createServer(async (req, res) => {
  let url;
  try { url = new URL(req.url, "http://localhost"); } catch { return send(res, 400, "Bad request", { "Content-Type": "text/plain; charset=utf-8" }); }
  if (req.method === "POST" && url.pathname === "/api/enquiries") return receiveEnquiry(req, res);
  if (req.method !== "GET" && req.method !== "HEAD") return send(res, 405, "Method not allowed", { "Content-Type": "text/plain; charset=utf-8", "Allow": "GET, HEAD, POST" });
  if (url.pathname === "/healthz") return sendJson(res, 200, { status: "ok" });
  if (legacyRoutes.has(url.pathname)) return redirect(res, legacyRoutes.get(url.pathname));
  if (/^\/newsinfo\d+\.html$/.test(url.pathname) || /^\/news(?:\/\d+)?\.html$/.test(url.pathname)) return redirect(res, "/about");
  if (url.pathname === "/sitemap.xml") return send(res, 200, sitemap(), { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=3600" });
  if (url.pathname.length > 1 && url.pathname.endsWith("/")) return redirect(res, `${url.pathname.slice(0, -1)}${url.search}`, 308);
  if (await serveStatic(req, res, url.pathname)) return;
  const page = getPage(url.pathname, Object.fromEntries(url.searchParams));
  if (page) return send(res, 200, renderLayout({ ...page, path: url.pathname }), { "Cache-Control": "no-cache" });
  const notFound = notFoundPage();
  send(res, 404, renderLayout({ ...notFound, path: url.pathname }), { "Cache-Control": "no-store" });
});

if (require.main === module) {
  server.listen(port, "0.0.0.0", () => console.log(`PrimeBot Australia is running on port ${port}`));
}

module.exports = { server, validateEnquiry, sitemap };
