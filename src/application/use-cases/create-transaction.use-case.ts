import { Injectable, Inject } from '@nestjs/common';
import { Transaction } from '../../domain/entities/transaction.entity';
import { AccountRepository } from '../../domain/repositories/account.repository';
import { TransactionRepository } from '../../domain/repositories/transaction.repository';

@Injectable()
export class CreateTransactionUseCase {
  constructor(
    @Inject('AccountRepository') private readonly accountRepo: AccountRepository,
    @Inject('TransactionRepository') private readonly transactionRepo: TransactionRepository,
  ) {}

  async execute(input: { accountId: number; type: 'deposit' | 'withdrawal'; amount: number }): Promise<Transaction> {
    const account = await this.accountRepo.findById(input.accountId);
    if (!account) {
      throw new Error('Account not found');
    }
    if (input.type === 'withdrawal' && account.balance < input.amount) {
      throw new Error('Insufficient balance');
    }
    const newBalance = input.type === 'deposit' ? account.balance + input.amount : account.balance - input.amount;
    account.balance = newBalance;
    await this.accountRepo.update(account);
    return this.transactionRepo.create({
      accountId: input.accountId,
      type: input.type,
      amount: input.amount,
    });
  }
}