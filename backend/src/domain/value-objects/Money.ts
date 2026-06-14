export class Money {
  private readonly cents: number;

  constructor(cents: number) {
    if (!Number.isInteger(cents)) {
      throw new Error("Money must be stored in cents.");
    }

    if (cents < 0) {
      throw new Error("Money cannot be negative.");
    }

    this.cents = cents;
  }

  static fromReais(value: number): Money {
    return new Money(Math.round(value * 100));
  }

  get value(): number {
    return this.cents;
  }

  add(amount: Money): Money {
    return new Money(this.cents + amount.value);
  }

  subtract(amount: Money): Money {
    if (this.cents < amount.value) {
      throw new Error("Saldo insuficiente.");
    }

    return new Money(this.cents - amount.value);
  }

  isLessThan(amount: Money): boolean {
    return this.cents < amount.value;
  }
}