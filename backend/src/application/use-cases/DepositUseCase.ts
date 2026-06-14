import { randomUUID } from "crypto";
import { Transaction } from "../../domain/entities/Transaction";
import { IAccountRepository } from "../../domain/repositories/IAccountRepository";
import { ITransactionRepository } from "../../domain/repositories/ITransactionRepository";
import { Money } from "../../domain/value-objects/Money";

interface Request {
  accountId: string;
  amount: number;
}

export class DepositUseCase {
  constructor(
    private readonly accountRepository: IAccountRepository,
    private readonly transactionRepository: ITransactionRepository
  ) {}

  async execute({ accountId, amount }: Request): Promise<void> {
    const account = await this.accountRepository.findById(accountId);

    if (!account) {
      throw new Error("Conta não encontrada.");
    }

    const money = Money.fromReais(amount);

    account.credit(money);

    await this.accountRepository.save(account);

    await this.transactionRepository.save(
      new Transaction(randomUUID(), "DEPOSIT", money, undefined, accountId)
    );
  }
}