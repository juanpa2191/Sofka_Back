import { Injectable, Inject } from '@nestjs/common';
import { Account } from '../../domain/entities/account.entity';
import { AccountRepository } from '../../domain/repositories/account.repository';

@Injectable()
export class CreateAccountUseCase {
  constructor(
    @Inject('AccountRepository') private readonly accountRepo: AccountRepository,
  ) {}

  async execute(input: { holderName: string; accountNumber: string; initialBalance: number }): Promise<Account> {
    const existing = await this.accountRepo.findByAccountNumber(input.accountNumber);
    if (existing) {
      throw new Error('Account number already exists');
    }
    return this.accountRepo.create({
      holderName: input.holderName,
      accountNumber: input.accountNumber,
      balance: input.initialBalance,
    });
  }
}