# Security policy

If you find a security issue in this site or its deployment, please email
**bruceomondi960@gmail.com** with the details instead of opening a public issue.
I'll reply within a few days.

## What protects this site

- HTTPS only (TLS 1.2 and 1.3), HSTS, a strict Content Security Policy and other security headers, set by Caddy.
- The site runs in a read-only, non-root container with every Linux capability dropped.
- Deploys use an SSH key that can only run one script, which accepts nothing but an image tag.
- Every change is scanned for leaked secrets (gitleaks), code issues (CodeQL), misconfigurations
  and known vulnerabilities (Trivy) before it can be deployed; the live image is re-scanned weekly.
