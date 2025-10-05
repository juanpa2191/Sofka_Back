import { Injectable, Inject } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { User } from '../../domain/entities/user.entity';
import { UserRepository } from '../../domain/repositories/user.repository';

@Injectable()
export class RegisterUserUseCase {
  constructor(
    @Inject('UserRepository') private readonly userRepo: UserRepository,
  ) {}

  async execute(input: { username: string; password: string }): Promise<User> {
    const existingUser = await this.userRepo.findByUsername(input.username);
    if (existingUser) {
      throw new Error('Username already exists');
    }

    const hashedPassword = await bcrypt.hash(input.password, 10);

    return this.userRepo.create({
      username: input.username,
      password: hashedPassword,
      isActive: true,
    });
  }
}