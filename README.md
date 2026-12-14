# Modofrontend

MODO storefront built with React, Vite and Tailwind CSS.

Run `pnpm install` and `pnpm dev` for local development. The development server proxies API and upload requests to the backend at `http://127.0.0.1:5001`.

Run `pnpm build` to generate `dist/`. Set `VITE_API_URL` before building if the backend runs on a separate origin. Configure the host to serve `index.html` for storefront routes.
