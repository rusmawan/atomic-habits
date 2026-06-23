# Ban Kota habit tracker — Node runtime.
# Deps install INSIDE the image so the native better-sqlite3 addon links against
# this image's glibc. Build the SPA bundle, then prune dev deps for a lean image.
FROM node:20-slim

ENV NODE_ENV=production \
    PORT=8080 \
    DATA_DIR=/data

WORKDIR /app

# install all deps (incl. esbuild/react for the build step)
COPY package.json package-lock.json* ./
RUN npm install --include=dev && npm cache clean --force

# app source + build the precompiled SPA bundle, then drop dev deps
COPY index.js db.js build.js ./
COPY public ./public
RUN npm run build && npm prune --omit=dev

RUN mkdir -p /data && chown -R node:node /data /app
USER node

EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=4s --start-period=5s \
  CMD node -e "fetch('http://127.0.0.1:8080/healthz').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"

CMD ["node", "index.js"]
