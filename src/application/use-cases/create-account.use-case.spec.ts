import { Test, TestingModule } from '@nestjs/testing';
import { CreateAccountUseCase } from './create-account.use-case';

const mockAccountRepo = {
  create: jest.fn(),
  findByAccountNumber: jest.fn(),
};

describe('CreateAccountUseCase', () => {
  let useCase: CreateAccountUseCase;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CreateAccountUseCase,
        {
          provide: 'AccountRepository',
          useValue: mockAccountRepo,
        },
      ],
    }).compile();

    useCase = module.get<CreateAccountUseCase>(CreateAccountUseCase);
  });

  it('should create account', async () => {
    mockAccountRepo.findByAccountNumber.mockResolvedValue(null);
    mockAccountRepo.create.mockResolvedValue({ id: 1, holderName: 'John', accountNumber: '123', balance: 100 });

    const result = await useCase.execute({ holderName: 'John', accountNumber: '123', initialBalance: 100 });

    expect(result).toEqual({ id: 1, holderName: 'John', accountNumber: '123', balance: 100 });
  });

  it('should throw error if account number exists', async () => {
    mockAccountRepo.findByAccountNumber.mockResolvedValue({ id: 1 });

    await expect(useCase.execute({ holderName: 'John', accountNumber: '123', initialBalance: 100 })).rejects.toThrow('Account number already exists');
  });
});