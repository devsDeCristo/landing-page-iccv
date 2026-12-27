# syntax=docker/dockerfile:1

# Mesma versão do sistema-iccv-frontend. O package.json exige >=22.12.
ARG NODE_VERSION=24.19.0

# -------------------------------------------------------------------- build
FROM node:${NODE_VERSION}-slim AS build
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

COPY . .
RUN npm run build

# ------------------------------------------------------------------ runtime
# Só o dist estático + nginx: a imagem final não carrega Node nem node_modules.
FROM nginx:1.29-alpine AS runtime

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
