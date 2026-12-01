FROM nginx:alpine

# Copiar archivos HTML, CSS, JS
COPY html/ /usr/share/nginx/html/

# Copiar archivos de assets
COPY assets/ /usr/share/nginx/html/assets/

# Copiar configuración de Nginx
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Exponer puerto 80
EXPOSE 80

# Comando para iniciar Nginx
CMD ["nginx", "-g", "daemon off;"]
