
# Stage 1: Install production dependencies
FROM node:22-alpine AS dependencies

WORKDIR /app

COPY package*.json ./

RUN npm ci --omit=dev


# Stage 2: Production image
FROM node:22-alpine AS production

WORKDIR /app

ENV NODE_ENV=production

# Copy dependencies from stage 1
COPY --from=dependencies /app/node_modules ./node_modules

# Copy backend source code
COPY . .

# Create log directory and give permission to node user
RUN mkdir -p logs uploads && \
    chown -R node:node /app

# S3: Run as non-root user
USER node

EXPOSE 5000

CMD ["node", "server.js"]
