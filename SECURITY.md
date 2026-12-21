# Security

This is a static portfolio site (one `index.html`, no server, no database, no third-party scripts).

- Report a problem: saifbhq@gmail.com
- The only outside request is the contact form (FormSubmit). It has a honeypot field, a minimum-time check, a 30 second rate limit, length limits and input cleaning.
- A strict Content-Security-Policy is applied (inline scripts allowed only by SHA-256 hash).

## After editing `index.html`
Inline scripts are allowed by hash, so run this after every edit or the scripts will be blocked:

    python3 tools/update-csp.py
