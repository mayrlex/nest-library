import { Body, Controller, Get } from '@nestjs/common';
import { BorrowService } from './borrow.service';

@Controller('borrowed')
export class BorrowedController {
    constructor(private readonly borrowService: BorrowService) {}

    @Get()
    findAllBorrowed() {
        return this.borrowService.findAllBorrowed();
    }
}
