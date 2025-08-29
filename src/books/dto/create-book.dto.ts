import { IsBoolean, IsInt, IsString, Length } from 'class-validator';

export class CreateBookDto {
    @IsString()
    @Length(2, 64)
    title: string;

    @IsString()
    @Length(1, 32)
    author: string;

    @IsInt()
    publishedYear: number;

    @IsString()
    genre: string;

    @IsBoolean()
    isAvailable: boolean;
}
