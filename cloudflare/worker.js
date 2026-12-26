const RAW = "https://raw.githubusercontent.com/seifamr123/eng-seif-portfolio/main/";
const TYPES = {
  "index.html":"text/html; charset=utf-8",
  "robots.txt":"text/plain; charset=utf-8",
  "sitemap.xml":"application/xml; charset=utf-8",
  "favicon.svg":"image/svg+xml",
  "og.png":"image/png",
  "Seif-Amr-CV.pdf":"application/pdf",
  ".well-known/security.txt":"text/plain; charset=utf-8"
};
// The page carries its own hash-based CSP in a <meta> tag (updated by tools/update-csp.py).
// Here we only add the directives a <meta> tag cannot express.
const CSP = "frame-ancestors 'none'; upgrade-insecure-requests";
export default {
  async fetch(request) {
    if (request.method !== "GET" && request.method !== "HEAD") return new Response("Method not allowed", {status:405, headers:{Allow:"GET, HEAD"}});
    const url = new URL(request.url);
    let p = url.pathname.replace(/^\/+/, "");
    if (p === "") p = "index.html";
    if (!TYPES[p]) {
      if (!p.includes(".")) p = "index.html"; else return new Response("Not found", {status:404});
    }
    const res = await fetch(RAW + p, { cf: { cacheTtl: 60, cacheEverything: true } });
    if (!res.ok) return new Response("Not found", {status:404});
    const h = new Headers();
    h.set("Content-Type", TYPES[p]);
    h.set("Cache-Control", "public, max-age=60");
    h.set("X-Content-Type-Options", "nosniff");
    h.set("Referrer-Policy", "strict-origin-when-cross-origin");
    h.set("Strict-Transport-Security", "max-age=63072000; includeSubDomains; preload");
    h.set("X-Frame-Options", "DENY");
    h.set("Cross-Origin-Opener-Policy", "same-origin");
    h.set("Cross-Origin-Resource-Policy", "same-origin");
    h.set("Permissions-Policy", "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()");
    if (p === "index.html") h.set("Content-Security-Policy", CSP);
    if (p === "Seif-Amr-CV.pdf") h.set("Content-Disposition", 'attachment; filename="Seif-Amr-CV.pdf"');
    return new Response(request.method === "HEAD" ? null : res.body, { status: 200, headers: h });
  }
};
