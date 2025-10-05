import { Injectable, Inject } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { UserRepository } from '../../domain/repositories/user.repository';

@Injectable()
export class LoginUserUseCase {
  constructor(
    @Inject('UserRepository') private readonly userRepo: UserRepository,
  ) {}

  async execute(input: { username: string; password: string }): Promise<{ user: any; isValid: boolean }> {
    const user = await this.userRepo.findByUsername(input.username);
    if (!user) {
      return { user: null, isValid: false };
    }

    const isValid = await bcrypt.compare(input.password, user.password);
    return { user: isValid ? { id: user.id, username: user.username } : null, isValid };
  }
}