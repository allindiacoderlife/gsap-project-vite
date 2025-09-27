# Multi-stage Dockerfile for Vite React GSAP project
# Stage 1: Build the application
FROM node:20-alpine AS builder

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production=false --silent

# Copy source code
COPY . .

# Build the application
RUN npm run build

# Stage 2: Production server
FROM nginx:alpine AS production

# Install Node.js for serve (lightweight alternative)
RUN apk add --no-cache nodejs npm

# Install serve globally
RUN npm install -g serve@latest

# Copy built application from builder stage
COPY --from=builder /app/dist /usr/share/nginx/html

# Create a simple script to serve with proper MIME types
RUN echo '#!/bin/sh' > /start.sh && \
    echo 'serve -s /usr/share/nginx/html -l 3000 --no-clipboard' >> /start.sh && \
    chmod +x /start.sh

# Expose port
EXPOSE 3000

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost:3000/ || exit 1

# Start the application with serve
CMD ["/start.sh"]