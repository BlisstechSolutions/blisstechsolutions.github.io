# VPS Deployment & CI/CD Guide

Reference configuration and workflows for deploying the Astro static site (`dist/`) to an Ubuntu/Debian VPS running **Nginx** and **Let's Encrypt (Certbot)**.

## 1. Branch & Deployment Mapping

| Trigger | Workflow | Target Environment | Remote Directory |
| --- | --- | --- | --- |
| PR to `staging` / `main`, or push to `feat/**` | `.github/workflows/ci.yml` | CI Check only | — |
| Push to `staging` (or manual dispatch) | `.github/workflows/deploy-staging.yml` | `https://staging.blisstechsolutions.in` | `/var/www/staging.blisstechsolutions.in` |
| Push to `main` (or manual dispatch) | `.github/workflows/deploy-prod.yml` | `https://blisstechsolutions.in` | `/var/www/blisstechsolutions.in` |

## 2. Required GitHub Secrets

Configure these under **Settings → Secrets and variables → Actions** (or per GitHub Environment `staging` / `production`):

| Secret | Required | Description |
| --- | --- | --- |
| `VPS_HOST` | Yes | VPS IP address or SSH hostname |
| `VPS_USER` | Yes | SSH deploy username (e.g. `deploy`) |
| `VPS_SSH_KEY` | Yes | Private SSH key matching `~/.ssh/authorized_keys` on the VPS |
| `VPS_PORT` | No | SSH port (defaults to `22`) |
| `VPS_SSH_KNOWN_HOSTS` | No | Pinned output of `ssh-keyscan -H <VPS_HOST>` |
| `VPS_STAGING_DIR` | No | Overrides `/var/www/staging.blisstechsolutions.in` |
| `VPS_PROD_DIR` | No | Overrides `/var/www/blisstechsolutions.in` |

## 3. One-Time VPS Setup

```bash
# 1. Create web roots and Certbot ACME directory
sudo mkdir -p /var/www/blisstechsolutions.in /var/www/staging.blisstechsolutions.in /var/www/certbot
sudo chown -R deploy:www-data /var/www/blisstechsolutions.in /var/www/staging.blisstechsolutions.in

# 2. Issue SSL certificates with Certbot (before enabling HTTPS server blocks, or via standalone/nginx plugin)
sudo certbot certonly --standalone -d blisstechsolutions.in -d www.blisstechsolutions.in
sudo certbot certonly --standalone -d staging.blisstechsolutions.in

# 3. Install Nginx config and reload
sudo cp deploy/nginx.conf /etc/nginx/sites-available/blisstechsolutions.conf
sudo ln -s /etc/nginx/sites-available/blisstechsolutions.conf /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
```

## 4. Post-Deploy Verification

```bash
# Legacy .html 301 redirects
curl -I https://blisstechsolutions.in/career.html
curl -I https://blisstechsolutions.in/feed.html
curl -I https://blisstechsolutions.in/index.html

# Canonical www -> apex & HTTP -> HTTPS redirects
curl -I http://blisstechsolutions.in/
curl -I https://www.blisstechsolutions.in/

# Clean URLs, caching headers, and 404 status
curl -I https://blisstechsolutions.in/services
curl -I https://blisstechsolutions.in/nonexistent-page
curl -I https://staging.blisstechsolutions.in/robots.txt
```
