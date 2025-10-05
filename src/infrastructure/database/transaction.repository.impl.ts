import { Injectable } from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { Transaction } from '../../domain/entities/transaction.entity';
import { TransactionRepository } from '../../domain/repositories/transaction.repository';

@Injectable()
export class TransactionRepositoryImpl implements TransactionRepository {
  private transactionRepo: Repository<Transaction>;

  constructor(
    @InjectDataSource()
    private dataSource: DataSource,
  ) {
    this.transactionRepo = this.dataSource.getRepository(Transaction);
  }

  async create(transaction: Omit<Transaction, 'id' | 'date' | 'account'>): Promise<Transaction> {
    const newTransaction = this.transactionRepo.create(transaction);
    return this.transactionRepo.save(newTransaction);
  }

  async findByAccountId(accountId: number): Promise<Transaction[]> {
    return this.transactionRepo.find({ where: { accountId } });
  }
}