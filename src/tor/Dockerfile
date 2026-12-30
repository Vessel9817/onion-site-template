# Using current stable version of Python
# EOL: Oct 2031
# https://devguide.python.org/versions/
ARG PYTHON_VERSION=python:3.15-slim

FROM ${PYTHON_VERSION} AS vanguards

RUN apt-get update -qq \
    && apt-get install -yqq --no-install-recommends \
        python3-stem=1.8.2-1.1 \
    && apt-get clean -qq \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /project/
ARG VANGUARDS_URL=https://github.com/mikeperry-tor/vanguards.git#6aea6ce32b06098a597f4203ec3fbb06a0859bab
ADD [ "$VANGUARDS_URL", "./vanguards/" ]
WORKDIR /project/vanguards/
RUN pip install -r "./requirements.txt"

ENTRYPOINT [ "python3", "/project/vanguards/src/vanguards.py" ]

FROM vanguards AS run

RUN apt-get update -qq \
    && apt-get install -yqq --no-install-recommends \
        curl=8.14.1-2+deb13u7 \
        tor=0.4.9.15-0+deb13u1 \
    && apt-get clean -qq \
    && rm -rf /var/lib/apt/lists/* \
    && chmod 700 -R "/var/lib/tor" \
    && chown -R debian-tor:debian-tor "/var/lib/tor" \
    && chown -R debian-tor:debian-tor "/etc/tor"

WORKDIR /project/
COPY --link --chmod="+x" [ "./entrypoint.sh", "./" ]

ENTRYPOINT [ "/project/entrypoint.sh" ]
ENV DISABLE_VANGUARDS=
ENV VANGUARDS_ARGS=
ENV SOCKS_PORT=9050
EXPOSE "${SOCKS_PORT}"
