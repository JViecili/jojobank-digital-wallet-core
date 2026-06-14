import { Account } from "../entities/Account";

export interface IAccountRepository {
  findById(id: string): Promise<Account | null>;
  findByDocument(document: string): Promise<Account | null>;
  create(account: Account, password: string): Promise<void>;
  save(account: Account): Promise<void>;
}