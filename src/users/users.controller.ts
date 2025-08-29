import {
    Body,
    Controller,
    Get,
    Param,
    ParseIntPipe,
    Post,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-users.dto';

@Controller('users')
export class UsersController {
    constructor(private readonly usersService: UsersService) {}

    @Post()
    create(@Body() createBookDto: CreateUserDto) {
        return this.usersService.create(createBookDto);
    }

    @Get()
    findAll() {
        return this.usersService.findAll();
    }

    @Get(':id/history')
    borrowHistory(@Param('id', ParseIntPipe) id: number) {
        return this.usersService.borrowHistory(id);
    }
}
