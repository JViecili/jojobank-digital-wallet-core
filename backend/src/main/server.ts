import express from "express";
import cors from "cors";
import jwt from "jsonwebtoken";
import "dotenv/config";

import { prisma } from "../infrastructure/prisma";

import { PrismaAccountRepository } from "../infrastructure/repositories/PrismaAccountRepository";
import { PrismaTransactionRepository } from "../infrastructure/repositories/PrismaTransactionRepository";

import { CreateAccountUseCase } from "../application/use-cases/CreateAccountUseCase";
import { DepositUseCase } from "../application/use-cases/DepositUseCase";
import { WithdrawUseCase } from "../application/use-cases/WithdrawUseCase";
import { TransferFundsUseCase } from "../application/use-cases/TransferFundsUseCase";

const app = express();

app.use(cors());
app.use(express.json());

const accountRepository = new PrismaAccountRepository();
const transactionRepository = new PrismaTransactionRepository();

const JWT_SECRET = process.env.JWT_SECRET || "jojobank_secret_key";

app.post("/accounts", async (req, res) => {
  try {
    const { ownerName, email, document, password } = req.body;

    const useCase = new CreateAccountUseCase(accountRepository);

    await useCase.execute({
      ownerName,
      email,
      document,
      password,
    });

    return res.status(201).json({
      message: "Conta criada com sucesso.",
    });
  } catch (error: any) {
    return res.status(400).json({
      error: error.message,
    });
  }
});

app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const account = await prisma.account.findUnique({
      where: { email },
    });

    if (!account || account.password !== password) {
      return res.status(401).json({
        error: "Email ou senha inválidos.",
      });
    }

    const token = jwt.sign(
      {
        accountId: account.id,
        email: account.email,
      },
      JWT_SECRET,
      {
        expiresIn: "1d",
      }
    );

    return res.status(200).json({
      token,
      account: {
        id: account.id,
        ownerName: account.ownerName,
        email: account.email,
        document: account.document,
        balance: account.balance,
      },
    });
  } catch (error: any) {
    return res.status(400).json({
      error: error.message,
    });
  }
});

app.get("/me", async (req, res) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({
        error: "Token não informado.",
      });
    }

    const [, token] = authHeader.split(" ");

    const decoded = jwt.verify(token, JWT_SECRET) as {
      accountId: string;
      email: string;
    };

    const account = await prisma.account.findUnique({
      where: { id: decoded.accountId },
    });

    if (!account) {
      return res.status(401).json({
        error: "Conta não encontrada.",
      });
    }

    return res.status(200).json({
      account: {
        id: account.id,
        ownerName: account.ownerName,
        email: account.email,
        document: account.document,
        balance: account.balance,
      },
    });
  } catch {
    return res.status(401).json({
      error: "Token inválido ou expirado.",
    });
  }
});

app.post("/deposit", async (req, res) => {
  try {
    const { accountId, amount } = req.body;

    const useCase = new DepositUseCase(accountRepository, transactionRepository);

    await useCase.execute({
      accountId,
      amount,
    });

    return res.status(200).json({
      message: "Depósito realizado com sucesso.",
    });
  } catch (error: any) {
    return res.status(400).json({
      error: error.message,
    });
  }
});

app.post("/withdraw", async (req, res) => {
  try {
    const { accountId, amount } = req.body;

    const useCase = new WithdrawUseCase(
      accountRepository,
      transactionRepository
    );

    await useCase.execute({
      accountId,
      amount,
    });

    return res.status(200).json({
      message: "Saque realizado com sucesso.",
    });
  } catch (error: any) {
    return res.status(400).json({
      error: error.message,
    });
  }
});

app.post("/transfer", async (req, res) => {
  try {
    const { senderId, receiverId, amount } = req.body;

    const useCase = new TransferFundsUseCase(
      accountRepository,
      transactionRepository
    );

    await useCase.execute({
      senderId,
      receiverId,
      amount,
    });

    return res.status(200).json({
      message: "Transferência realizada com sucesso.",
    });
  } catch (error: any) {
    return res.status(400).json({
      error: error.message,
    });
  }
});

app.listen(3333, () => {
  console.log("JojoBank API running on http://localhost:3333");
});