import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import { BooksRepository } from './books.repository';

@Injectable()
export class BooksService {
    constructor(private booksRepo: BooksRepository) {}

    async create(createBookDto: CreateBookDto) {
        return await this.booksRepo.create(createBookDto);
    }

    async findAll() {
        return await this.booksRepo.findAll();
    }

    async findById(id: number) {
        const book = await this.booksRepo.findById(id);

        if (!book) {
            throw new NotFoundException(`Книга с id ${id} не найдена!`);
        }

        return book;
    }

    async update(id: number, updateBookDto: UpdateBookDto) {
        const isBookExists = await this.booksRepo.findById(id);

        if (!isBookExists) {
            throw new NotFoundException(`Книга с id ${id} не найдена!`);
        }

        return await this.booksRepo.update(id, updateBookDto);
    }

    async delete(id: number) {
        const isBookExists = await this.booksRepo.findById(id);

        if (!isBookExists) {
            throw new NotFoundException(`Книга с id ${id} не найдена!`);
        }

        return await this.booksRepo.delete(id);
    }

    async swithAvailable(id: number, isAvailable: boolean) {
        await this.update(id, { isAvailable });
    }
}
