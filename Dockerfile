FROM nginx:alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY index.html embed.html /usr/share/nginx/html/
COPY js/ /usr/share/nginx/html/js/
COPY projects/ /usr/share/nginx/html/projects/

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -q -O /dev/null http://127.0.0.1/healthz || exit 1
