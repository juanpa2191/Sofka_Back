import { Injectable, Inject } from '@nestjs/common';
import { Account } from '../../domain/entities/account.entity';
import { AccountRepository } from '../../domain/repositories/account.repository';

@Injectable()
export class ListAccountsUseCase {
  constructor(
    @Inject('AccountRepository') private readonly accountRepo: AccountRepository,
  ) {}

  async execute(): Promise<Account[]> {
    return this.accountRepo.findAll();
  }
}