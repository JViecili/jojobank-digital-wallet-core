import { Transaction } from "../../domain/entities/Transaction";
import { ITransactionRepository } from "../../domain/repositories/ITransactionRepository";
import { prisma } from "../prisma";

export class PrismaTransactionRepository implements ITransactionRepository {
  async save(transaction: Transaction): Promise<void> {
    await prisma.transaction.create({
      data: {
        id: transaction.id,
        type: transaction.type,
        amount: transaction.amount.value,
        senderId: transaction.senderId,
        receiverId: transaction.receiverId,
        createdAt: transaction.createdAt,
      },
    });
  }
}