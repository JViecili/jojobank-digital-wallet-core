import { Account } from "../../domain/entities/Account";
import { IAccountRepository } from "../../domain/repositories/IAccountRepository";
import { Document } from "../../domain/value-objects/Document";
import { Money } from "../../domain/value-objects/Money";
import { prisma } from "../prisma";

export class PrismaAccountRepository implements IAccountRepository {
  async findById(id: string): Promise<Account | null> {
    const account = await prisma.account.findUnique({ where: { id } });

    if (!account) return null;

    return new Account(
      account.id,
      account.ownerName,
      account.email,
      new Document(account.document),
      new Money(account.balance)
    );
  }

  async findByDocument(document: string): Promise<Account | null> {
    const account = await prisma.account.findUnique({ where: { document } });

    if (!account) return null;

    return new Account(
      account.id,
      account.ownerName,
      account.email,
      new Document(account.document),
      new Money(account.balance)
    );
  }
  
  async create(account: Account, password: string): Promise<void> {
  await prisma.account.create({
    data: {
      id: account.id,
      ownerName: account.ownerName,
      email: account.email,
      document: account.document.value,
      password,
      balance: account.getBalance().value,
    },
  });
}

  async save(account: Account): Promise<void> {
    await prisma.account.update({
      where: { id: account.id },
      data: {
        balance: account.getBalance().value,
      },
    });
  }
}