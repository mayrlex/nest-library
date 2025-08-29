import {
    ConflictException,
    Injectable,
    NotFoundException,
} from '@nestjs/common';
import { BorrowRepository } from './borrow.repository';
import { CreateBorrowDto } from './dto/create-borrow.dto';
import { ReturnBorrowDto } from './dto/return-borrow.dto';
import { BooksService } from 'src/books/books.service';

@Injectable()
export class BorrowService {
    constructor(
        private borrowRepo: BorrowRepository,
        private booksService: BooksService,
    ) {}

    async borrow(createBorrowDto: CreateBorrowDto) {
        const isBookBorrowed = await this.booksService.findById(
            createBorrowDto.bookId,
        );

        if (!isBookBorrowed.isAvailable) {
            throw new ConflictException('Error: эта книга уже арендована!');
        }

        await this.booksService.swithAvailable(createBorrowDto.bookId, false);

        return await this.borrowRepo.create(createBorrowDto);
    }

    async findAllBorrowed() {
        return this.borrowRepo.findAll();
    }

    async findAllBorrowedByUserId(id: number) {
        return this.borrowRepo.findByUserId(id);
    }

    async returnBorrowed(returnBorrowedDto: ReturnBorrowDto) {
        const borrow = await this.borrowRepo.findById(
            returnBorrowedDto.borrowId,
        );

        if (!borrow) {
            throw new NotFoundException(
                'Error: книга с таким id не арендована, либо не существует!',
            );
        }

        await this.booksService.swithAvailable(borrow.bookId, true);
        return await this.borrowRepo.update(returnBorrowedDto);
    }
}
