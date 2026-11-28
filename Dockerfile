# Etapa de compilación
FROM node:20-alpine AS builder

WORKDIR /app

# Instala dependencias aprovechando la caché de Docker
COPY package*.json ./
RUN if [ -f package-lock.json ]; then npm ci; else npm install; fi

# Copia el código y genera la versión de producción
COPY . .
RUN npm run build

# Detecta automáticamente la salida de Vite (dist) o Create React App (build)
RUN if [ -d dist ]; then cp -r dist /tmp/site; \
    elif [ -d build ]; then cp -r build /tmp/site; \
    else echo "No se encontró dist ni build después de npm run build"; exit 1; fi

# Etapa de producción
FROM nginx:1.27-alpine

location = /poke { return 301 /poke/; }

RUN rm -f /etc/nginx/conf.d/default.conf && \
    printf '%s\n' \
    'server {' \
    '    listen 80;' \
    '    server_name _;' \
    '    root /usr/share/nginx/html;' \
    '    index index.html;' \
    '    location = / { return 302 /poke/; }' \
    '    location /poke/ {' \
    '        try_files $uri $uri/ /poke/index.html;' \
    '    }' \
    '}' > /etc/nginx/conf.d/default.conf

COPY --from=builder /tmp/site/ /usr/share/nginx/html/poke/

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]