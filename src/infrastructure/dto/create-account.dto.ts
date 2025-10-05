import { IsString, IsNumber, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateAccountDto {
  @ApiProperty({
    description: 'Name of the account holder',
    example: 'John Doe',
  })
  @IsString()
  holderName: string;

  @ApiProperty({
    description: 'Unique account number',
    example: 'ACC-001',
  })
  @IsString()
  accountNumber: string;

  @ApiProperty({
    description: 'Initial balance for the account',
    example: 1000.00,
    minimum: 0,
  })
  @IsNumber()
  @Min(0)
  initialBalance: number;
}