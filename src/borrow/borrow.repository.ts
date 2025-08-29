import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateBorrowDto } from './dto/create-borrow.dto';
import { ReturnBorrowDto } from './dto/return-borrow.dto';

@Injectable()
export class BorrowRepository {
    constructor(private prisma: PrismaService) {}

    async findAll() {
        return this.prisma.borrow.findMany();
    }

    async findById(id: number) {
        return this.prisma.borrow.findUnique({
            where: {
                id,
            },
        });
    }

    async findByUserId(userId: number) {
        return this.prisma.borrow.findMany({
            where: {
                userId,
            },

            select: {
                borrowedAt: true,
                returnedAt: true,
            },
        });
    }

    async create(createBorrowDto: CreateBorrowDto) {
        return this.prisma.borrow.create({
            data: {
                ...createBorrowDto,
            },
        });
    }

    async update(returnBorrowedDto: ReturnBorrowDto) {
        return this.prisma.borrow.update({
            where: {
                id: returnBorrowedDto.borrowId,
            },

            data: {
                returnedAt: new Date(),
            },
        });
    }

    async delete(returnBookDto: ReturnBorrowDto) {
        return this.prisma.borrow.delete({
            where: {
                id: returnBookDto.borrowId,
            },
        });
    }
}
