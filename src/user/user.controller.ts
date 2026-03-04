import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { AuthGuard } from '../auth/auth.guard';


@Controller('user')
export class UserController {
    constructor(private readonly userService: UserService) {}
    @Get()
    getUsers() {
        return this.userService.getUsers();
    }

    @Post('create')
    createUser(@Body() body: CreateUserDto) {
        return this.userService.createUser(body);
    }
}
