ARG ALPINE_VERSION=alpine:3@sha256:f59abe656b692d901e184be3445e084786602108599d2a51d229c0f5a48c71bf

FROM ${ALPINE_VERSION}

WORKDIR /project/
RUN \
    apk update \
    && apk add --no-cache socat

ARG USER=1000:1000
COPY --link --chmod=+x [ "./entrypoint.sh", "./" ]

USER "${USER}"
ENV EXPOSE_PORT=80
EXPOSE "${EXPOSE_PORT}"

# Redirecting traffic from localhost to the nginx container
# Note: requires env var FORWARD_ADDR
ENTRYPOINT [ "/project/entrypoint.sh" ]
