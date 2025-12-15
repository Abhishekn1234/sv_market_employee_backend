import { CurrentUser, JwtAuthGuard, UserDTO } from '@faizudheen/shared';
import type { JwtUser } from '@faizudheen/shared';
import { BadRequestException, Controller, Get, UseGuards } from '@nestjs/common';
import { UserService } from './user.service';

@Controller('user')
@UseGuards(JwtAuthGuard)
export class UserController {

    constructor(
        private readonly userService: UserService
    ){}

    @Get('me')
    async getProfile(@CurrentUser() user: JwtUser):Promise<UserDTO> {
        const myUser = await this.userService.findById(user.id);
        if (!myUser) {
            throw new BadRequestException("User not found")
        }
        return new UserDTO(myUser);
    }
}
