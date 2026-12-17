#!/bin/sh
# Forced command for the "deploy" SSH key (installed as /usr/local/bin/deploy-portfolio).
# GitHub Actions connects with that key and sends only an image tag; this script is the
# only thing the key can run. It cannot open a shell, forward ports or run anything else.
set -eu

TAG="${SSH_ORIGINAL_COMMAND:-}"
refuse() { echo "refused: expected an image tag like sha-0123abcd" >&2; exit 1; }
# whole-string checks (no grep, so a line break can't sneak a second line past the pattern)
case "$TAG" in sha-*) ;; *) refuse ;; esac
case "${TAG#sha-}" in "" | *[!0-9a-f]*) refuse ;; esac
[ "${#TAG}" -ge 11 ] && [ "${#TAG}" -le 44 ] || refuse

cd /opt/deploy/portfolio
docker pull --quiet "ghcr.io/tkayops/portfolio:$TAG"
printf 'TAG=%s\n' "$TAG" > .env
docker compose up -d --remove-orphans
docker image prune -f >/dev/null
echo "deployed $TAG"
