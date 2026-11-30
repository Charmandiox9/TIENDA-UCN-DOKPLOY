FROM nginx:alpine AS production
COPY nginx.conf /etc/nginx/nginx.conf
EXPOSE 80

FROM production AS local
COPY prediccion.conf /etc/nginx/conf.d/tienda-prediccion.conf
