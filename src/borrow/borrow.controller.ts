import { Body, Controller, Post } from '@nestjs/common';
import { CreateBorrowDto } from './dto/create-borrow.dto';
import { BorrowService } from './borrow.service';

@Controller('borrow')
export class BorrowController {
    constructor(private readonly borrowService: BorrowService) {}

    @Post()
    borrow(@Body() createBorrowDto: CreateBorrowDto) {
        return this.borrowService.borrow(createBorrowDto);
    }
}
