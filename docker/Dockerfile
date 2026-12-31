# =============================================================================
# Stage 1: Build static assets (Node.js is discarded after this stage)
# =============================================================================
FROM node:22-alpine AS builder

WORKDIR /build

# Install dependencies cleanly using lockfile (layer caching)
COPY app/package.json app/package-lock.json ./
RUN npm ci --no-audit --no-fund

# Copy application source and public assets, then compile to static /build/dist
COPY app/index.html app/vite.config.js ./
COPY app/public ./public
COPY app/src ./src
RUN npm run build

# =============================================================================
# Stage 2: Minimal unprivileged Nginx runtime (non-root UID 101, port 8080)
# =============================================================================
FROM nginxinc/nginx-unprivileged:1.27-alpine AS runtime

LABEL org.opencontainers.image.title="devsecops-portfolio" \
      org.opencontainers.image.description="Hardened non-root Nginx serving static portfolio assets" \
      org.opencontainers.image.source="https://github.com/MM123FS/devsecops-portfolio"

# Apply latest Alpine security patches and create snippet directory
USER 0
RUN apk upgrade --no-cache \
    && mkdir -p /etc/nginx/snippets \
    && rm -rf /usr/share/nginx/html/*
USER 101

# Copy hardened Nginx configuration & reusable security headers snippet
COPY --chown=101:101 docker/security-headers.conf /etc/nginx/snippets/security-headers.conf
COPY --chown=101:101 docker/nginx.conf /etc/nginx/conf.d/default.conf

# Copy only compiled static assets from Stage 1 (zero Node.js, zero source)
COPY --from=builder --chown=101:101 /build/dist /usr/share/nginx/html

# Ensure static assets are strictly read-only for the runtime user
USER 0
RUN find /usr/share/nginx/html -type d -exec chmod 0555 {} + \
    && find /usr/share/nginx/html -type f -exec chmod 0444 {} + \
    && chmod 0444 /etc/nginx/conf.d/default.conf /etc/nginx/snippets/security-headers.conf
USER 101

EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://127.0.0.1:8080/healthz || exit 1

CMD ["nginx", "-g", "daemon off;"]
