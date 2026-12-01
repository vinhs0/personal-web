This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Docker

Services (see `docker-compose.yml`):

- `web` - the Next.js app (multi-stage `Dockerfile`, `output: "standalone"`, non-root, healthchecked). Not published to the host.
- `proxy` - nginx reverse proxy (`nginx/`) in front of `web`: forwarded headers, WebSocket upgrade, gzip, long-cache for `/_next/static/`, and `/healthz`. The only service with a host port.

```bash
docker compose up --build -d      # production-like stack at http://localhost:8080
docker compose ps                 # check health
docker compose logs -f web
docker compose down
```

Set `PROXY_PORT` (e.g. `PROXY_PORT=80`) in the shell or a `.env` file to change the host port (default 8080). Other variables in `.env` are passed to `web`.

Development with hot reload (source bind-mounted, runs `next dev`):

```bash
docker compose -f docker-compose.yml -f docker-compose.dev.yml up --build
```
