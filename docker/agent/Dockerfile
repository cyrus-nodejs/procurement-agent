FROM node:22-alpine

WORKDIR /app

COPY package.json .
COPY pnpm-lock.yaml .

RUN corepack enable

RUN pnpm install

COPY . .

RUN pnpm build procurement-agent

EXPOSE 4000

CMD ["node","dist/agents/procurement-agent/index.js"]