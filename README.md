# Azure connectivity smoke test

Minimal **React + Vite** app to verify that client laptops can open your deployed URL (HTTPS + JS) before moving the full ITC dashboard.

Reference: clients could already open external sites such as [Machine Dashboard (example)](https://itc-medak-sandwich.clarityai.live/) — this project is the same idea: a tiny SPA you control and deploy.

## Local run

```powershell
cd azure-smoke-test
npm install
npm run dev
```

## Build

```powershell
npm run build
```

Output: `dist/` (static files only).

## Deploy on Azure (recommended: Static Web Apps)

1. Push this folder to **Azure DevOps** or **GitHub** (or zip `dist/` for manual upload).
2. In [Azure Portal](https://portal.azure.com): **Create resource** → **Static Web App**.
3. Connect the repo (or use **Other** and deploy from GitHub Actions / manual).
4. Build settings:
   - **App location**: `/` or `azure-smoke-test` if the repo root is the parent folder.
   - **Output location**: `dist`
5. After deploy, Azure gives a URL like `https://<name>.azurestaticapps.net` — share that with the client.

For a **single zip deploy** without Git: use **Azure Storage** static website + **CDN**, or upload `dist/` via **VS Code Azure extension** / **Azure CLI** `az staticwebapp` workflows.

## Custom domain (optional)

In the Static Web App → **Custom domains**, add something like `itc-dashboard.yourcompany.com` and follow DNS instructions.

## After the test passes

Swap this app for the main project (`web-dashboard/`) using the same build output pattern (`npm run build` → `dist`).
