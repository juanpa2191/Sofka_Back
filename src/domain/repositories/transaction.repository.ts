import { Transaction } from '../entities/transaction.entity';

export interface TransactionRepository {
  create(transaction: Omit<Transaction, 'id' | 'date' | 'account'>): Promise<Transaction>;
  findByAccountId(accountId: number): Promise<Transaction[]>;
}