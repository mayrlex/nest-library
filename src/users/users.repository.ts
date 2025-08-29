import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateUserDto } from './dto/create-users.dto';

@Injectable()
export class UsersRepository {
    constructor(private prisma: PrismaService) {}

    async findAll() {
        return await this.prisma.user.findMany();
    }

    async findByEmail(email: string) {
        return await this.prisma.user.findUnique({
            where: {
                email,
            },
        });
    }

    async create(createUsersDto: CreateUserDto) {
        return await this.prisma.user.create({
            data: {
                ...createUsersDto,
            },
        });
    }
}
