import { randomUUID } from "crypto";
import { Money } from "../../domain/value-objects/Money";
import { Transaction } from "../../domain/entities/Transaction";
import { IAccountRepository } from "../../domain/repositories/IAccountRepository";
import { ITransactionRepository } from "../../domain/repositories/ITransactionRepository";

interface TransferFundsRequest {
  senderId: string;
  receiverId: string;
  amount: number;
}

export class TransferFundsUseCase {
  constructor(
    private readonly accountRepository: IAccountRepository,
    private readonly transactionRepository: ITransactionRepository
  ) {}

  async execute({ senderId, receiverId, amount }: TransferFundsRequest): Promise<void> {
    const sender = await this.accountRepository.findById(senderId);
    const receiver = await this.accountRepository.findById(receiverId);

    if (!sender) {
      throw new Error("Conta de origem não encontrada.");
    }

    if (!receiver) {
      throw new Error("Conta de destino não encontrada.");
    }

    const money = Money.fromReais(amount);

    sender.debit(money);
    receiver.credit(money);

    await this.accountRepository.save(sender);
    await this.accountRepository.save(receiver);

    const transaction = new Transaction(
      randomUUID(),
      "TRANSFER",
      money,
      senderId,
      receiverId
    );

    await this.transactionRepository.save(transaction);
  }
}