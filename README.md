# Retiro Carnaval 2027 — Setup completo

## Estrutura de pastas

```
retiro-2027/
├── api/
│   └── sheets.js
├── src/
│   ├── components/
│   │   ├── Layout.jsx
│   │   ├── KpiCard.jsx
│   │   ├── Modal.jsx
│   │   └── Toast.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Inscritos.jsx
│   │   └── Custos.jsx
│   ├── api.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .env.local
├── index.html
├── package.json
├── vercel.json
└── vite.config.js
```

## 1. Inicializar o projeto

```bash
mkdir retiro-2027 && cd retiro-2027
npm create vite@latest . -- --template react
npm install
npm install react-router-dom
```

## 2. Variável de ambiente

Crie `.env.local` na raiz:
```
APPS_SCRIPT_URL=https://script.google.com/macros/s/SEU_ID/exec
```

Na Vercel, adicione essa variável em:
Settings → Environment Variables → `APPS_SCRIPT_URL`

## 3. Deploy na Vercel

```bash
npm install -g vercel
vercel login
vercel --prod
```

Ou conecte o repositório GitHub em vercel.com → Import Project.
