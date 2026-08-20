# wajadi-web

Website project Wajadi — dibangun dari template [nuxtjs-starterkit-agent](https://github.com/jefripunza/nuxtjs-starterkit-agent).

## Stack

- **Nuxt 4.5** (SSR + CSR universal rendering)
- **Tailwind CSS** — Portrait design system (Refero)
- **Pinia + Pinia Colada** — state management & smart data fetching
- **GSAP** — animations
- **Nitro** — server engine (`/api/ping`)

## Pages

- `/` — Home (hero + polaroid cards + API ping demo)
- `/about` — About project & tech stack
- `/profile` — Profile
- `/contact` — Contact
- `/post` — Articles & newsletter

## Development

```bash
npm install --legacy-peer-deps
npm run dev
```

## Production build

```bash
npm run build
```

## Docker

Multi-stage Dockerfile (builder → nitro runner), port `3004`.

```bash
docker build -t wajadi-web .
docker run -p 3004:3004 wajadi-web
```
