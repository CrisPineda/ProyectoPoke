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

# Copia la configuración de Nginx
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copia los archivos compilados
COPY --from=builder /tmp/site/ /usr/share/nginx/html/poke/

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]