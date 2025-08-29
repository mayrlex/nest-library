import { Module } from '@nestjs/common';
import { BorrowService } from './borrow.service';
import { BorrowController } from './borrow.controller';
import { BorrowedController } from './borrowed.controller';
import { BorrowRepository } from './borrow.repository';
import { ReturnController } from './return.controller';
import { BooksModule } from 'src/books/books.module';

@Module({
    imports: [BooksModule],
    controllers: [BorrowController, BorrowedController, ReturnController],
    providers: [BorrowService, BorrowRepository],
    exports: [BorrowService],
})
export class BorrowModule {}
