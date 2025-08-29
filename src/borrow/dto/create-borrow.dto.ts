import { IsNumber } from 'class-validator';

export class CreateBorrowDto {
    @IsNumber()
    userId: number;

    @IsNumber()
    bookId: number;
}
