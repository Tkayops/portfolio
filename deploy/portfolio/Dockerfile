# The portfolio: static files served by Alpine's Nginx package, running as a non-root user.
# Alpine's package gets security fixes quickly; `apk upgrade` pulls in anything released since.
# Build from the repository root:  docker build -f deploy/portfolio/Dockerfile -t portfolio .
FROM alpine:3.24

ARG VERSION=dev
LABEL org.opencontainers.image.source="https://github.com/Tkayops/portfolio" \
      org.opencontainers.image.description="Bruce Omondi's portfolio (ochiengbruce.tech)"

RUN apk upgrade --no-cache \
 && apk add --no-cache nginx \
 && rm -f /etc/nginx/http.d/default.conf \
 && mkdir -p /usr/share/nginx/html

COPY deploy/portfolio/nginx-main.conf /etc/nginx/nginx.conf
COPY deploy/portfolio/nginx.conf /etc/nginx/http.d/site.conf
COPY site/ /usr/share/nginx/html/

# version.txt lets the deploy job confirm the live site runs this exact commit
RUN echo "$VERSION" > /usr/share/nginx/html/version.txt && nginx -t

USER nginx
EXPOSE 80
HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO /dev/null http://127.0.0.1/ || exit 1
CMD ["nginx", "-e", "/dev/stderr", "-g", "daemon off;"]
