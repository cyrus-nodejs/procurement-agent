FROM node:22-alpine

WORKDIR /app

COPY package.json .
COPY pnpm-lock.yaml .

RUN corepack enable

RUN pnpm install

COPY . .

RUN pnpm build api

EXPOSE 3000

CMD ["node","dist/apps/api/main.js"]