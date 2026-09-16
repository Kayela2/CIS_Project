# Image de développement uniquement — sert de base au service `frontend` de
# docker-compose.yml (npm run dev). Le build de production (Vite → dist/,
# servi par le backend) se fait via le Dockerfile racine, comme sur HEARTH.
FROM node:20-slim
WORKDIR /app
COPY package*.json ./
RUN npm ci --silent
COPY . .
EXPOSE 3000
CMD ["npm", "run", "dev", "--", "--host"]
