FROM node:22-alpine

WORKDIR /app

COPY package.json .
COPY pnpm-lock.yaml .

RUN corepack enable

RUN pnpm install

COPY . .

RUN pnpm build web

EXPOSE 3001

CMD ["pnpm","start:web"]