import { User } from '../entities/user.entity';

export interface UserRepository {
  create(user: Omit<User, 'id'>): Promise<User>;
  findByUsername(username: string): Promise<User | null>;
}