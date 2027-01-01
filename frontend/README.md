# ProcureMatch AI – Week 2 frontend

This Vite/React frontend is a **demonstration skeleton**, not a complete invoice verification service. The design follows the Week 2 Figma screens. It was prepared with AI coding assistance for review, testing, and learning.

## Run on Windows (PowerShell)
From the repository's frontend folder:

```powershell
npm.cmd ci
npm.cmd run dev
```

Open the local URL printed by Vite (normally http://localhost:5173). Use Node.js 20.19+ in the 20.x line or 22.12+.

```powershell
npm.cmd run build
```

## Core components
- `src/components/Navbar.jsx`: shared responsive navigation.
- `src/components/Hero.jsx`: landing-page heading, copy and CTA.
- `src/components/Card.jsx`: reusable title, description, optional image or icon, value and link.
- `src/components/Footer.jsx`: shared footer, links and copyright.
- `src/components/StatusBadge.jsx`: secondary UI helper.

## Routes
- `/` – Home
- `/dashboard` – example metrics and invoice list
- `/documents` – searchable sample document list and preview
- `/login` – mock login form

Figma also contains planned AI verification and Settings screens. Real authentication, uploads, document extraction, storage and approval workflow are future functionality. All amounts and supplier records in this demo are fictional. No API keys or backend connections are included.
