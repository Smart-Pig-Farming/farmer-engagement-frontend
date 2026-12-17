# ---- Build stage: install dependencies and produce the static bundle ----
FROM node:22-alpine AS build

WORKDIR /app

# Install dependencies first so this layer is cached until the lockfile changes
COPY package.json package-lock.json ./
RUN npm ci

# Copy the rest of the source and build
COPY . .

# Backend address baked into the bundle at build time, e.g.
#   docker build --build-arg VITE_API_BASE_URL=https://api.example.com .
# Left unset, the app falls back to http://localhost:8080 (see src/config.js).
ARG VITE_API_BASE_URL
RUN npm run build

# ---- Runtime stage: serve the static files with nginx ----
FROM nginx:stable-alpine AS runtime

# SPA-aware nginx config (client-side routing fallback, asset caching, gzip)
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Static bundle from the build stage
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
