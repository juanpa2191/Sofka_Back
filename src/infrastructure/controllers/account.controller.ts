import { Controller, Get, Post, Param, Body, UseGuards, ParseIntPipe, BadRequestException, NotFoundException } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiParam } from '@nestjs/swagger';
import { CreateAccountUseCase } from '../../application/use-cases/create-account.use-case';
import { GetAccountUseCase } from '../../application/use-cases/get-account.use-case';
import { ListAccountsUseCase } from '../../application/use-cases/list-accounts.use-case';
import { JwtAuthGuard } from '../config/jwt-auth.guard';
import { CreateAccountDto } from '../dto/create-account.dto';

@ApiTags('accounts')
@ApiBearerAuth('JWT-auth')
@Controller('accounts')
@UseGuards(JwtAuthGuard)
export class AccountController {
  constructor(
    private readonly createAccountUseCase: CreateAccountUseCase,
    private readonly getAccountUseCase: GetAccountUseCase,
    private readonly listAccountsUseCase: ListAccountsUseCase,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Create a new account' })
  @ApiResponse({
    status: 201,
    description: 'Account created successfully',
    schema: {
      type: 'object',
      properties: {
        id: { type: 'number', example: 1 },
        holderName: { type: 'string', example: 'John Doe' },
        accountNumber: { type: 'string', example: 'ACC-001' },
        balance: { type: 'number', example: 1000.00 },
      },
    },
  })
  @ApiResponse({ status: 400, description: 'Bad request - Account number already exists' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async create(@Body() body: CreateAccountDto) {
    try {
      return await this.createAccountUseCase.execute(body);
    } catch (error) {
      throw new BadRequestException(error.message);
    }
  }

  @Get()
  @ApiOperation({ summary: 'List all accounts' })
  @ApiResponse({
    status: 200,
    description: 'List of accounts',
    schema: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          id: { type: 'number', example: 1 },
          holderName: { type: 'string', example: 'John Doe' },
          accountNumber: { type: 'string', example: 'ACC-001' },
          balance: { type: 'number', example: 1000.00 },
        },
      },
    },
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async list() {
    return this.listAccountsUseCase.execute();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get account by ID' })
  @ApiParam({ name: 'id', description: 'Account ID', type: 'number' })
  @ApiResponse({
    status: 200,
    description: 'Account details',
    schema: {
      type: 'object',
      properties: {
        id: { type: 'number', example: 1 },
        holderName: { type: 'string', example: 'John Doe' },
        accountNumber: { type: 'string', example: 'ACC-001' },
        balance: { type: 'number', example: 1000.00 },
      },
    },
  })
  @ApiResponse({ status: 404, description: 'Account not found' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async get(@Param('id', ParseIntPipe) id: number) {
    try {
      const account = await this.getAccountUseCase.execute(id);
      if (!account) {
        throw new NotFoundException('Account not found');
      }
      return account;
    } catch (error) {
      throw new BadRequestException(error.message);
    }
  }
}