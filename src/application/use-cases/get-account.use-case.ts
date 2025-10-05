import { Injectable, Inject } from '@nestjs/common';
import { Account } from '../../domain/entities/account.entity';
import { AccountRepository } from '../../domain/repositories/account.repository';

@Injectable()
export class GetAccountUseCase {
  constructor(
    @Inject('AccountRepository') private readonly accountRepo: AccountRepository,
  ) {}

  async execute(id: number): Promise<Account | null> {
    return this.accountRepo.findById(id);
  }
}