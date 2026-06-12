FROM node:22-alpine

WORKDIR /app

COPY package.json .
COPY pnpm-lock.yaml .

RUN corepack enable

RUN pnpm install

COPY . .

RUN pnpm build mcp-server

EXPOSE 4001

CMD ["node","dist/services/mcp-server/index.js"]