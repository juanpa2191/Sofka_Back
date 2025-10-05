import { Injectable, Inject } from '@nestjs/common';
import { Transaction } from '../../domain/entities/transaction.entity';
import { TransactionRepository } from '../../domain/repositories/transaction.repository';

@Injectable()
export class ListTransactionsUseCase {
  constructor(
    @Inject('TransactionRepository') private readonly transactionRepo: TransactionRepository,
  ) {}

  async execute(accountId: number): Promise<Transaction[]> {
    return this.transactionRepo.findByAccountId(accountId);
  }
}