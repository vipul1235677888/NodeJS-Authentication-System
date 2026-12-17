
FROM node:22-bookworm-slim

WORKDIR /app

COPY package*.json ./

RUN npm ci --omit=dev

COPY . .

ENV NODE_ENV=production

RUN find . -path './node_modules' -prune -o \
    -type f -name '*.js' -exec node --check {} \;

EXPOSE 3000

CMD ["node", "app.js"]
