import { Injectable } from '@nestjs/common';
import { UserService } from 'src/user/user.service';
import { RegisterUserDto } from './dto/registerUser.dto';

@Injectable()
export class AuthService {
    constructor(private readonly userService: UserService) { }
    registerUser(registerUserDto: RegisterUserDto) {

        console.log('Registering user:', registerUserDto); 
        // Logic for registering a user would go here

        /**
         * check if user already exists
         * hash the password
         * store user in the database
         * generate jwt token
         * send token in response
         * 
         */
       return this.userService.createUser();
        return { message: 'User registered successfully' };

    }
}
