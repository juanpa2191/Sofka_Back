import { IsNumber, IsEnum, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateTransactionDto {
  @ApiProperty({
    description: 'ID of the account for the transaction',
    example: 1,
  })
  @IsNumber()
  accountId: number;

  @ApiProperty({
    description: 'Type of transaction',
    enum: ['deposit', 'withdrawal'],
    example: 'deposit',
  })
  @IsEnum(['deposit', 'withdrawal'])
  type: 'deposit' | 'withdrawal';

  @ApiProperty({
    description: 'Amount of the transaction',
    example: 500.00,
    minimum: 0.01,
  })
  @IsNumber()
  @Min(0.01)
  amount: number;
}