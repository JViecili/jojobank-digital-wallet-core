import { randomUUID } from "crypto";
import { Account } from "../../domain/entities/Account";
import { IAccountRepository } from "../../domain/repositories/IAccountRepository";
import { Document } from "../../domain/value-objects/Document";
import { Money } from "../../domain/value-objects/Money";

interface Request {
  ownerName: string;
  email: string;
  document: string;
  password: string;
}

export class CreateAccountUseCase {
  constructor(private readonly accountRepository: IAccountRepository) {}

  async execute({ ownerName, email, document, password }: Request): Promise<void> {
    const doc = new Document(document);

    const accountAlreadyExists = await this.accountRepository.findByDocument(doc.value);

    if (accountAlreadyExists) {
      throw new Error("Já existe uma conta com esse documento.");
    }

    const account = new Account(
      randomUUID(),
      ownerName,
      email,
      doc,
      new Money(0)
    );

    await this.accountRepository.create(account, password);
  }
}