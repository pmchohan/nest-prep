import { IsString, IsEmail } from 'class-validator';

export class CreateUserDto {

  @IsString()
  name: string | undefined;

  @IsEmail()
  email: string;

  constructor(name: string | undefined, email: string="") {
    this.name = name;
    this.email = email;
  }
}