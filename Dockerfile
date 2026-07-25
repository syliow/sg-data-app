# Build the app 
FROM node:22-alpine AS builder
WORKDIR /app

# Copy source files and compile application
COPY . .
RUN npm ci && npm run build

# Run the app in production 
FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production

# Copy compiled build output to keep image size small
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static

# Expose port and start server
EXPOSE 3000
CMD ["node", "server.js"]
