import { ConflictException, Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-users.dto';
import { UsersRepository } from './users.repository';
import { BorrowService } from 'src/borrow/borrow.service';

@Injectable()
export class UsersService {
    constructor(
        private usersRepo: UsersRepository,
        private borrowService: BorrowService,
    ) {}

    async findAll() {
        return await this.usersRepo.findAll();
    }

    async borrowHistory(id: number) {
        return await this.borrowService.findAllBorrowedByUserId(id);
    }

    async create(createBookDto: CreateUserDto) {
        const isUserExists = await this.usersRepo.findByEmail(
            createBookDto.email,
        );

        if (isUserExists) {
            throw new ConflictException(
                'Error: Пользователь с таким email уже существует!',
            );
        }

        return await this.usersRepo.create(createBookDto);
    }
}
