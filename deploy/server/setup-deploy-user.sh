#!/usr/bin/env bash
# One-time VPS setup so GitHub Actions can deploy. Run on the server with sudo, from the repo's
# deploy/server folder, passing the deploy PUBLIC key in quotes:
#
#   sudo bash setup-deploy-user.sh "ssh-ed25519 AAAA... github-actions-deploy"
#
# It creates a "deploy" user whose key can only run deploy-portfolio, installs the image-based
# compose file, and adds "deploy" to the SSH allow-list.
set -euo pipefail

PUBKEY="${1:?Pass the deploy public key in quotes}"
case "$PUBKEY" in
  ssh-ed25519\ *) ;;
  *) echo "Expected an ssh-ed25519 public key"; exit 1 ;;
esac
HERE="$(cd "$(dirname "$0")" && pwd)"

id deploy >/dev/null 2>&1 || adduser --disabled-password --gecos "" deploy
usermod -aG docker deploy

install -m 0755 -o root -g root "$HERE/deploy-portfolio.sh" /usr/local/bin/deploy-portfolio

install -d -m 0700 -o deploy -g deploy /home/deploy/.ssh
printf 'restrict,command="/usr/local/bin/deploy-portfolio" %s\n' "$PUBKEY" > /home/deploy/.ssh/authorized_keys
chown deploy:deploy /home/deploy/.ssh/authorized_keys
chmod 0600 /home/deploy/.ssh/authorized_keys

install -d /opt/deploy/portfolio
install -m 0644 "$HERE/../portfolio/docker-compose.yml" /opt/deploy/portfolio/docker-compose.yml
chown -R deploy:deploy /opt/deploy/portfolio

HARDEN=/etc/ssh/sshd_config.d/00-hardening.conf
if [ -f "$HARDEN" ] && grep -q '^AllowUsers' "$HARDEN" && ! grep -Eq '^AllowUsers.*\bdeploy\b' "$HARDEN"; then
  sed -i 's/^AllowUsers.*/& deploy/' "$HARDEN"
fi
sshd -t
systemctl reload ssh

echo "Done. The deploy user can now only run deploy-portfolio."
echo "Add this server's host key to GitHub as VPS_KNOWN_HOSTS:  ssh-keyscan -t ed25519 $(hostname -I | awk '{print $1}')"
