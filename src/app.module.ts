import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { Account } from './domain/entities/account.entity';
import { Transaction } from './domain/entities/transaction.entity';
import { User } from './domain/entities/user.entity';
import { AccountRepositoryImpl } from './infrastructure/database/account.repository.impl';
import { TransactionRepositoryImpl } from './infrastructure/database/transaction.repository.impl';
import { UserRepositoryImpl } from './infrastructure/database/user.repository.impl';
import { CreateAccountUseCase } from './application/use-cases/create-account.use-case';
import { GetAccountUseCase } from './application/use-cases/get-account.use-case';
import { ListAccountsUseCase } from './application/use-cases/list-accounts.use-case';
import { CreateTransactionUseCase } from './application/use-cases/create-transaction.use-case';
import { ListTransactionsUseCase } from './application/use-cases/list-transactions.use-case';
import { RegisterUserUseCase } from './application/use-cases/register-user.use-case';
import { LoginUserUseCase } from './application/use-cases/login-user.use-case';
import { JwtStrategy } from './infrastructure/config/jwt.strategy';
import { AuthController } from './infrastructure/controllers/auth.controller';
import { AccountController } from './infrastructure/controllers/account.controller';
import { TransactionController } from './infrastructure/controllers/transaction.controller';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'I6p4maez.',
      database: 'savings_db',
      entities: [Account, Transaction, User],
      synchronize: true,
    }),
    TypeOrmModule.forFeature([Account, Transaction, User]),
    PassportModule,
    JwtModule.register({
      secret: 'secret',
      signOptions: { expiresIn: '1h' },
    }),
  ],
  controllers: [AuthController, AccountController, TransactionController],
  providers: [
    {
      provide: 'AccountRepository',
      useClass: AccountRepositoryImpl,
    },
    {
      provide: 'TransactionRepository',
      useClass: TransactionRepositoryImpl,
    },
    {
      provide: 'UserRepository',
      useClass: UserRepositoryImpl,
    },
    CreateAccountUseCase,
    GetAccountUseCase,
    ListAccountsUseCase,
    CreateTransactionUseCase,
    ListTransactionsUseCase,
    RegisterUserUseCase,
    LoginUserUseCase,
    JwtStrategy,
  ],
})
export class AppModule {}
