import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Account {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  holderName: string;

  @Column({ unique: true })
  accountNumber: string;

  @Column('decimal', { precision: 10, scale: 2 })
  balance: number;
}