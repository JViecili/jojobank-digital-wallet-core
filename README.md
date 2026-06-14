# JojoBank

Sistema de carteira digital desenvolvido utilizando DDD (Domain Driven Design), SOLID, TypeScript, Express, Prisma e SQLite.

## Tecnologias

* Node.js
* TypeScript
* Express
* Prisma ORM
* SQLite
* React
* JWT Authentication

## Arquitetura

O projeto foi estruturado seguindo os princípios de DDD:

### Domain Layer

* Account
* Transaction
* Money (Value Object)
* Document (Value Object)

### Application Layer

* CreateAccountUseCase
* DepositUseCase
* WithdrawUseCase
* TransferFundsUseCase

### Infrastructure Layer

* PrismaAccountRepository
* PrismaTransactionRepository

### Presentation Layer

* REST API
* React Frontend

## Funcionalidades

* Cadastro de contas
* Login com JWT
* Depósito
* Saque
* Transferência entre contas
* Histórico de transações
* Persistência em banco de dados

## Executando o projeto

### Backend

```bash
cd backend
npm install
npx prisma migrate dev
npm run dev
```

### Frontend

```bash
npm install
npm run dev
```

## Regras de Negócio

* Contas iniciam com saldo zero.
* Não é permitido saldo negativo.
* Transferências debitam da origem e creditam no destino.
* Valores monetários são armazenados em centavos através do Value Object Money.
* A validação de saldo é realizada na camada de domínio.
