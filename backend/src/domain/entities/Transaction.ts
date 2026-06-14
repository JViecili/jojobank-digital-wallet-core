import { Money } from "../value-objects/Money";

export type TransactionType = "DEPOSIT" | "WITHDRAW" | "TRANSFER";

export class Transaction {
  constructor(
    public readonly id: string,
    public readonly type: TransactionType,
    public readonly amount: Money,
    public readonly senderId?: string,
    public readonly receiverId?: string,
    public readonly createdAt: Date = new Date()
  ) {}
}