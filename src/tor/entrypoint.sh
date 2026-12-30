#!/bin/sh

chmod 700 -R "/var/lib/tor/website/"
chown -R 100:100 "/var/lib/tor/website/"

chown -R debian-tor:debian-tor "/etc/tor/torrc"

if [ -z "$DISABLE_VANGUARDS" ]; then
    # Splitting on whitespace into separate arguments, without expanding globs
    set -f
    # shellcheck disable=SC2086
    python3 '/project/vanguards/src/vanguards.py' $VANGUARDS_ARGS &
    set +f
fi

exec tor "$@"
