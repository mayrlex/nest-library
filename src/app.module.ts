import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { BooksModule } from './books/books.module';
import { PrismaModule } from './prisma/prisma.module';
import { PrismaService } from './prisma/prisma.service';
import { UsersModule } from './users/users.module';
import { BorrowModule } from './borrow/borrow.module';

@Module({
    imports: [PrismaModule, BooksModule, UsersModule, BorrowModule],
    controllers: [AppController],
    providers: [AppService, PrismaService],
})
export class AppModule {}
