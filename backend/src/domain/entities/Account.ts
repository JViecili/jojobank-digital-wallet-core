import { Money } from "../value-objects/Money";
import { Document } from "../value-objects/Document";

export class Account {
  constructor(
    public readonly id: string,
    public readonly ownerName: string,
    public readonly email: string,
    public readonly document: Document,
    private balance: Money
  ) {}

  debit(amount: Money): void {
    this.balance = this.balance.subtract(amount);
  }

  credit(amount: Money): void {
    this.balance = this.balance.add(amount);
  }

  getBalance(): Money {
    return this.balance;
  }
}