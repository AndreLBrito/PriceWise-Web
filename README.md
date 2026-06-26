# PriceWise Web

Front-end desacoplado da PriceWise API, criado com React, TypeScript e Vite.

## Stack

- React
- TypeScript
- Vite
- React Router
- Axios
- TanStack Query
- React Hook Form
- Zod
- Tailwind CSS
- ESLint
- Prettier

## Requisitos

- Node.js 20 ou superior
- npm

## Configuração

Crie um arquivo `.env` a partir do exemplo:

```bash
cp .env.example .env
```

Configure a URL da API:

```env
VITE_API_BASE_URL=http://localhost:8080
```

## Instalação

```bash
npm install
```

## Execução

```bash
npm run dev
```

## Build

```bash
npm run build
```

## Qualidade

```bash
npm run lint
npm run format:check
```

## Estrutura inicial

```text
src/
├── app/
├── assets/
├── components/
├── config/
├── features/
├── hooks/
├── layouts/
├── lib/
├── pages/
├── routes/
├── services/
├── styles/
├── types/
└── utils/
```
