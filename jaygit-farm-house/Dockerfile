FROM node:24-bookworm-slim

WORKDIR /app


COPY package.json ./

RUN npm install --no-audit --no-fund

COPY . .

RUN npm run build

RUN mkdir -p /app/data && chown -R node:node /app

ENV NODE_ENV=production
ENV PORT=3000
ENV SQLITE_PATH=/app/data/jaygit.sqlite

EXPOSE 3000

USER node

CMD ["./node_modules/.bin/tsx", "server.ts"]
