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
- PriceWise API em execucao

## Configuracao

Crie um arquivo `.env` a partir do exemplo:

```bash
cp .env.example .env
```

Configure a URL base da PriceWise API:

```env
VITE_API_BASE_URL=http://localhost:8080
```

Links esperados da API em ambiente local:

- API: `http://localhost:8080`
- Documentacao interativa: `http://localhost:8080/scalar`

## Autenticacao

O login consome a PriceWise API real.

Endpoints usados:

- `POST /api/v1/auth/login`
- `POST /api/v1/auth/refresh-token`
- `POST /api/v1/auth/logout`
- `GET /api/v1/auth/me`

Usuarios de demonstracao da API:

- User: `demo@pricewise.com` / `Demo@123456`
- Admin: `admin@pricewise.com` / `Admin@123456`

A sessao guarda access token, refresh token e expiracao em `localStorage`. O Axios adiciona `Authorization: Bearer` automaticamente e tenta renovar o token uma vez quando a API retorna `401`. Se o refresh falhar, a sessao local e limpa.

## Dashboard

O dashboard consome endpoints reais da PriceWise API:

- `GET /api/v1/dashboard/summary`
- `GET /api/v1/dashboard/alerts/summary`

Os indicadores sao carregados com TanStack Query e possuem tratamento de carregamento, erro e ausencia de dados.

## Instalacao

```bash
npm install
```

## Execucao

```bash
npm run dev
```

Por padrao, o Vite disponibiliza a aplicacao em:

```text
http://localhost:5173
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
|-- app/
|-- assets/
|-- components/
|-- config/
|-- features/
|   |-- auth/
|   `-- dashboard/
|-- hooks/
|-- layouts/
|-- lib/
|-- pages/
|-- routes/
|-- services/
|-- styles/
|-- types/
`-- utils/
```
