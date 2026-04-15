# Stage 1: build
FROM node:18-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm install -g @angular/cli
RUN npm run build -- --configuration production

# Stage 2: serve
FROM nginx:alpine
COPY --from=build /app/dist/ai-prompt-library-frontend /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
