# PriceWise Web

Front-end desacoplado da PriceWise API, criado com React, TypeScript e Vite.

## Stack

- React + TypeScript
- Vite
- React Router
- Axios
- TanStack Query
- React Hook Form
- Zod
- Tailwind CSS
- Recharts
- ESLint
- Prettier

## Requisitos

- Node.js 20 ou superior
- npm
- PriceWise API em execução

## Configuração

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
- Documentação interativa: `http://localhost:8080/scalar`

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

## Scripts

```bash
npm run build
npm run lint
npm run format:check
```

## Autenticação

O login consome a PriceWise API real.

Endpoints usados:

- `POST /api/v1/auth/login`
- `POST /api/v1/auth/refresh-token`
- `POST /api/v1/auth/logout`
- `GET /api/v1/auth/me`
- `POST /api/v1/auth/change-password`

Usuários de demonstração da API:

- User: `demo@pricewise.com` / `Demo@123456`
- Admin: `admin@pricewise.com` / `Admin@123456`

A sessão guarda access token, refresh token e expiração em `localStorage`. O Axios adiciona `Authorization: Bearer` automaticamente e tenta renovar o token uma vez quando a API retorna `401`. Se o refresh falhar, a sessão local é limpa.

## Funcionalidades

- Dashboard com indicadores reais e gráficos com Recharts.
- Produtos com listagem, filtros, criação, edição, detalhes e remoção lógica.
- Lojas com listagem, filtros, criação, edição, detalhes e remoção lógica.
- Histórico de preços com registro manual, filtros e indicadores por produto.
- Alertas de preço com CRUD visual.
- Notificações disparadas por alertas.
- Canais de notificação por Webhook e E-mail.
- Configurações de conta, alteração de senha e preparo para tema.
- Administração com usuários, auditoria, outbox e execução manual do Price Check.

## Arquitetura

```text
src/
|-- app/            # providers, query client e error boundary
|-- assets/         # imagens e recursos estáticos
|-- components/     # componentes reutilizáveis de UI
|-- config/         # leitura e validação de ambiente
|-- features/       # domínios com services, hooks, schemas e types
|-- hooks/          # hooks compartilhados
|-- layouts/        # layouts autenticado e público
|-- lib/            # integrações auxiliares
|-- pages/          # páginas e telas compostas
|-- routes/         # rotas públicas, protegidas e administrativas
|-- services/       # cliente HTTP e serviços compartilhados
|-- styles/         # estilos globais
|-- types/          # tipos compartilhados
`-- utils/          # formatadores e utilitários
```

### Padrões adotados

- Código em inglês e textos visíveis ao usuário em português.
- Chamadas HTTP centralizadas em `services` por domínio.
- Dados remotos gerenciados por TanStack Query.
- Formulários com React Hook Form e validação Zod.
- Rotas protegidas por autenticação e rotas administrativas por role.
- Lazy loading das páginas para code splitting.
- Toasts globais, skeletons, empty states, modais e confirmações reutilizáveis.

## Screenshots

### Login

![Tela de login do PriceWise Web](docs/screenshots/login.png)

A pasta `docs/screenshots` também está reservada para capturas autenticadas da aplicação:

- `dashboard.png`
- `products.png`
- `admin-users.png`
- `settings.png`

As telas internas devem ser geradas com a PriceWise API em execução e um usuário autenticado.
