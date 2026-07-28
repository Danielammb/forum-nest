# nest-clean

API REST de um fórum desenvolvida com NestJS seguindo os princípios de Clean Architecture e Domain-Driven Design (DDD).

## Tecnologias

- **NestJS** — framework principal
- **Prisma** — ORM para acesso ao banco de dados
- **PostgreSQL** — banco de dados relacional
- **Redis** — cache de dados
- **AWS S3 / Cloudflare R2** — armazenamento de arquivos
- **JWT + Passport** — autenticação
- **Bcrypt** — hash de senhas
- **Zod** — validação de schemas
- **Vitest** — testes unitários e e2e
- **Docker** — ambiente local com PostgreSQL e Redis

## Configuração

Copie o arquivo de exemplo e preencha as variáveis:

```bash
cp .env.example .env
```

Suba os serviços com Docker:

```bash
docker-compose up -d
```

Instale as dependências e rode as migrations:

```bash
yarn install
npx prisma migrate dev
```

## Rodando o projeto

```bash
# desenvolvimento
yarn start:dev

# produção
yarn build
yarn start:prod
```

## Testes

```bash
# unitários
yarn test

# e2e
yarn test:e2e
```
