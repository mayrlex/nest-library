import { Body, Controller, Post } from '@nestjs/common';
import { ReturnBorrowDto } from './dto/return-borrow.dto';
import { BorrowService } from './borrow.service';

@Controller('return')
export class ReturnController {
    constructor(private borrowService: BorrowService) {}

    @Post()
    return(@Body() returnBookDto: ReturnBorrowDto) {
        return this.borrowService.returnBorrowed(returnBookDto);
    }
}
