# --- STAGE 1: Build ---
FROM node:20-alpine AS build
WORKDIR /app

# Accept the API URL as a build argument
ARG VITE_API_URL
# Set it as an environment variable for Vite to pick up
ENV VITE_API_URL=$VITE_API_URL

# Install dependencies
COPY package*.json ./
RUN npm install

# Copy source and build
COPY . .
RUN npm run build

# --- STAGE 2: Production ---
FROM nginx:stable-alpine
# Copy the custom nginx config for SPA routing
COPY nginx.conf /etc/nginx/conf.d/default.conf
# Copy built files from the build stage
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]