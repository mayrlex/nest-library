import { IsEmail, IsString, Length } from 'class-validator';

export class CreateUserDto {
    @IsString()
    @Length(1, 32)
    name: string;

    @IsEmail()
    email: string;
}
