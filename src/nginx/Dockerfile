ARG OPENRESTY_VERSION=openresty/openresty:noble@sha256:7d1c8f7033f00baea74133f0895f776405b0f2b49a19e688182b163fc087ef4a

# Ran as root to read secrets on startup
FROM ${OPENRESTY_VERSION} AS openresty-gixy

WORKDIR /project/

# Installing Gixy
COPY --chmod="+x" [ "./download-gixy.sh", "./" ]

ARG TARGETPLATFORM
ARG TARGETOS
ARG TARGETARCH
ARG GIXY_URL
ARG GIXY_VERSION
ARG GIXY_CHECKSUM
ARG GIXY_VERIFY_CHECKSUM=true

RUN \
    './download-gixy.sh' \
    && rm './download-gixy.sh'

# Configuring nginx to run after Gixy
COPY --link --chmod="+x" [ "./entrypoint.sh", "./" ]

# From nginx image; we fill it in, since OpenResty doesn't set it
ENV NGINX_VERSION="${NGINX_VERSION:-}"

# Depends on PROXY_ADDRESS env var
ENTRYPOINT [ "/project/entrypoint.sh" ]
CMD [ "--deep", "--fix", "/usr/local/openresty/nginx/conf/nginx.conf" ]
