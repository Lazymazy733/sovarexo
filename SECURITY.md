# Security Policy

## Supported Versions

Sovarexo is deployed continuously from the `main` branch (`lazymazy733.github.io/sovarexo`). Security fixes are applied directly to the latest live version.

| Version / Branch | Supported |
| ---------------- | --------- |
| `main` (latest)  | ✅        |
| Older commits    | ❌        |

## Reporting a Vulnerability

If you discover a security issue (such as Cross-Site Scripting (XSS), unsafe HTML rendering, or data leakage in local storage or Google Drive backups), please report it responsibly instead of opening a public issue:

1. **Private Reporting (Preferred):** Go to the **Security** tab in this repository and click **Report a vulnerability** to open a private GitHub Security Advisory.
2. **Email Contact:** Alternatively, email `to.giant.gem@gmail.com` with the subject line `[Security] Sovarexo Vulnerability Report` and include steps to reproduce the issue.

### What to Expect

- **Initial Response:** You will receive an acknowledgment within **72 hours**.
- **Updates:** Once verified, we will work on a fix and keep you updated on progress.
- **Disclosure:** Please allow time for a patch to be deployed to `main` before disclosing the vulnerability publicly.

## Security Architecture Notes

- **Local-First Storage:** Workspace data is stored locally in your browser (`localStorage` / IndexedDB) and is never sent to a custom backend server.
- **Third-Party APIs:** Features like Compass and optional Google Drive backup connect directly from your browser to their respective APIs (`photon.komoot.io`, `openstreetmap.org`, and Google APIs).
