import { IsNumber } from 'class-validator';

export class ReturnBorrowDto {
    @IsNumber()
    borrowId: number;
}
