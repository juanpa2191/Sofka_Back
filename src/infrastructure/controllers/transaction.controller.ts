import { Controller, Get, Post, Param, Body, UseGuards, ParseIntPipe, BadRequestException } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiParam } from '@nestjs/swagger';
import { CreateTransactionUseCase } from '../../application/use-cases/create-transaction.use-case';
import { ListTransactionsUseCase } from '../../application/use-cases/list-transactions.use-case';
import { JwtAuthGuard } from '../config/jwt-auth.guard';
import { CreateTransactionDto } from '../dto/create-transaction.dto';

@ApiTags('transactions')
@ApiBearerAuth('JWT-auth')
@Controller('transactions')
@UseGuards(JwtAuthGuard)
export class TransactionController {
  constructor(
    private readonly createTransactionUseCase: CreateTransactionUseCase,
    private readonly listTransactionsUseCase: ListTransactionsUseCase,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Create a new transaction (deposit or withdrawal)' })
  @ApiResponse({
    status: 201,
    description: 'Transaction created successfully',
    schema: {
      type: 'object',
      properties: {
        id: { type: 'number', example: 1 },
        accountId: { type: 'number', example: 1 },
        type: { type: 'string', example: 'deposit' },
        amount: { type: 'number', example: 500.00 },
        date: { type: 'string', format: 'date-time', example: '2023-10-03T14:25:00.000Z' },
      },
    },
  })
  @ApiResponse({ status: 400, description: 'Bad request - Insufficient balance or invalid data' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async create(@Body() body: CreateTransactionDto) {
    try {
      return await this.createTransactionUseCase.execute(body);
    } catch (error) {
      throw new BadRequestException(error.message);
    }
  }

  @Get(':accountId')
  @ApiOperation({ summary: 'List all transactions for an account' })
  @ApiParam({ name: 'accountId', description: 'Account ID', type: 'number' })
  @ApiResponse({
    status: 200,
    description: 'List of transactions',
    schema: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          id: { type: 'number', example: 1 },
          accountId: { type: 'number', example: 1 },
          type: { type: 'string', example: 'deposit' },
          amount: { type: 'number', example: 500.00 },
          date: { type: 'string', format: 'date-time', example: '2023-10-03T14:25:00.000Z' },
        },
      },
    },
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async list(@Param('accountId', ParseIntPipe) accountId: number) {
    return this.listTransactionsUseCase.execute(accountId);
  }
}