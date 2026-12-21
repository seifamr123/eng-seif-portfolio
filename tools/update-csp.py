#!/usr/bin/env python3
"""Recompute the SHA-256 hashes of every inline <script>/<style> in index.html and
write them into the CSP <meta> tag and the _headers file. Run after every edit."""
import re, hashlib, base64, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
html_p = root / "index.html"; hdr_p = root / "_headers"
s = html_p.read_text(encoding="utf-8")
def h(t): return "'sha256-" + base64.b64encode(hashlib.sha256(t.encode("utf-8")).digest()).decode() + "'"
scripts = []
for m in re.finditer(r"<script(?P<a>[^>]*)>(?P<b>.*?)</script>", s, re.S):
    if "ld+json" in m.group("a") or "src=" in m.group("a") or not m.group("b").strip(): continue
    scripts.append(h(m.group("b")))
styles = [h(m.group(1)) for m in re.finditer(r"<style[^>]*>(.*?)</style>", s, re.S)]
csp = ("default-src 'none'; script-src 'self' " + " ".join(sorted(set(scripts))) +
       "; style-src 'self' " + " ".join(sorted(set(styles))) + "; style-src-attr 'unsafe-inline'"
       "; img-src 'self' data: blob:; font-src 'self' data:; media-src 'self' data: blob:"
       "; connect-src https://formsubmit.co; base-uri 'none'; object-src 'none'; form-action 'none'")
s = re.sub(r'(<meta http-equiv="Content-Security-Policy" content=")[^"]*(")', lambda m: m.group(1) + csp + m.group(2), s, 1)
html_p.write_text(s, encoding="utf-8")
if hdr_p.exists():
    t = hdr_p.read_text(encoding="utf-8")
    full = csp + "; frame-ancestors 'none'; upgrade-insecure-requests"
    t = re.sub(r"  Content-Security-Policy: .*", "  Content-Security-Policy: " + full, t, 1)
    hdr_p.write_text(t, encoding="utf-8")
print("CSP updated:", len(scripts), "scripts,", len(styles), "styles")
