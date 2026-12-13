# Deployment Guide — JAYGIT Farm House

## 1. Local Development

```bash
npm install
cp .env.example .env
npm run dev
```

Visit `http://localhost:3000`. The Express server initializes SQLite automatically at `./data/jaygit.sqlite` and seeds demonstration data.

## 2. Production Build (Node.js)

```bash
npm run build
NODE_ENV=production npx tsx server.ts
```

## 3. Docker Compose Deployment (Single Command)

```bash
docker compose up --build -d
```

- Application + Nginx reverse proxy will be served at `http://localhost:8080`.
- SQLite data persists in the named Docker volume `jaygit_sqlite_data`.
- Health check endpoint: `GET /api/health`.

## 4. Kubernetes Deployment

Build and push (or load locally into k3s/kind/minikube) the container image as `jaygit-farmhouse:latest`, then apply:

```bash
kubectl apply -f kubernetes/deployment.yaml
```

> Note: SQLite uses a single-replica `Recreate` deployment with `ReadWriteOnce` PVC storage. For horizontal multi-replica production scaling, migrate `server/db.ts` to PostgreSQL.

## 5. Free Temporary Public Testing via Cloudflare Tunnel

```bash
cloudflared tunnel --url http://localhost:3000
```

This creates a temporary HTTPS URL for sharing previews without purchasing a domain or cloud server.

## 6. Administrator Account Setup

- Optionally set `ADMIN_DEMO_PASSWORD` in `.env` (or container secrets) before starting the server.
- If left unset, visit `/admin` and complete the one-time First-Run Administrator Setup form to claim and bcrypt-hash your admin password in SQLite.
