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

Configure a URL base da PriceWise API:

```env
VITE_API_BASE_URL=http://localhost:8080
```

Link esperado para a API em ambiente local:

- API: `http://localhost:8080`
- Documentação da API: `http://localhost:8080/swagger`

## Instalação

```bash
npm install
```

## Execução

```bash
npm run dev
```

Por padrão, o Vite disponibiliza a aplicação em:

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

## Observações

A interface atual usa dados mockados para apresentação visual. Os services e o cliente HTTP já estão preparados para integração futura com a PriceWise API.
