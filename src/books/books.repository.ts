import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { UpdateBookDto } from './dto/update-book.dto';
import { CreateBookDto } from './dto/create-book.dto';

@Injectable()
export class BooksRepository {
    constructor(private prisma: PrismaService) {}

    async findAll() {
        return await this.prisma.book.findMany();
    }

    async findById(id: number) {
        return await this.prisma.book.findUnique({
            where: {
                id,
            },
        });
    }

    async create(createBookDto: CreateBookDto) {
        return await this.prisma.book.create({
            data: {
                ...createBookDto,
            },
        });
    }

    async update(id: number, updateBookDto: UpdateBookDto) {
        return await this.prisma.book.update({
            where: {
                id,
            },
            data: {
                ...updateBookDto,
            },
        });
    }

    async delete(id: number) {
        return await this.prisma.book.delete({
            where: {
                id,
            },
        });
    }
}
