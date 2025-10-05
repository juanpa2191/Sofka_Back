import { Injectable } from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { Account } from '../../domain/entities/account.entity';
import { AccountRepository } from '../../domain/repositories/account.repository';

@Injectable()
export class AccountRepositoryImpl implements AccountRepository {
  private accountRepo: Repository<Account>;

  constructor(
    @InjectDataSource()
    private dataSource: DataSource,
  ) {
    this.accountRepo = this.dataSource.getRepository(Account);
  }

  async create(account: Omit<Account, 'id' | 'transactions'>): Promise<Account> {
    const newAccount = this.accountRepo.create(account);
    return this.accountRepo.save(newAccount);
  }

  async findById(id: number): Promise<Account | null> {
    return this.accountRepo.findOne({ where: { id } });
  }

  async findAll(): Promise<Account[]> {
    return this.accountRepo.find();
  }

  async findByAccountNumber(accountNumber: string): Promise<Account | null> {
    return this.accountRepo.findOne({ where: { accountNumber } });
  }

  async update(account: Account): Promise<Account> {
    return this.accountRepo.save(account);
  }
}