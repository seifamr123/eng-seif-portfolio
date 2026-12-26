# Cloudflare worker

`worker.js` is what runs at seifamr.seifamr.workers.dev. It serves the files of this repo
(main branch) through raw.githubusercontent.com, so every push goes live within about a minute.
Only files listed in `TYPES` are served: add a new file there (and redeploy the worker) before linking to it.
The page's Content-Security-Policy lives in a `<meta>` tag inside `index.html`; run `python3 tools/update-csp.py` after editing it.
