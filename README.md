# GenMedha.in

Digital technology and transformation agency site.

**This is GenMedha.in 2.0** — a greenfield Next.js marketing site. No CMS, no Payload, no database.

Canonical repository: **https://github.com/omniscientpress/genmedha-in**

The previous [GenMedhaHub](https://github.com/omniscientpress/GenMedhaHub) application (Payload + commerce IA) is superseded. Deploy from `genmedha-in`, not GenMedhaHub.

## Stack

Next.js 16 · TypeScript · Tailwind CSS v4 · no admin UI

## Pages

- `/` homepage
- `/services` + six capability pages
- `/solutions` + five architecture pages
- `/work` (intentional empty)
- `/about`
- `/insights` (shell)
- `/contact` (mailto until Resend)
- `/legal/*`

## Develop

```bash
pnpm install
pnpm dev
```

```bash
pnpm lint && pnpm typecheck && pnpm test && pnpm build
```

## Environment

See `.env.example`. MVP only needs `NEXT_PUBLIC_SERVER_URL`.

Phase 2 (later): Resend, HubSpot, Apollo, database forms.

## Deploy

Docker standalone (`Dockerfile`). Health: `GET /api/health`.
