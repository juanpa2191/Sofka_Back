import { Account } from '../entities/account.entity';

export interface AccountRepository {
  create(account: Omit<Account, 'id' | 'transactions'>): Promise<Account>;
  findById(id: number): Promise<Account | null>;
  findAll(): Promise<Account[]>;
  findByAccountNumber(accountNumber: string): Promise<Account | null>;
  update(account: Account): Promise<Account>;
}