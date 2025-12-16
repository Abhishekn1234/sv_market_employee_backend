import { CurrentUser, JwtAuthGuard, UserDTO } from '@faizudheen/shared';
import type { JwtUser } from '@faizudheen/shared';
import { BadRequestException, Body, Controller, Get, HttpCode, HttpStatus, Patch, Post, Put, UploadedFile, UploadedFiles, UseGuards, UseInterceptors } from '@nestjs/common';
import { UserService } from './user.service';
import { UpdatePasswordInput } from './dto/update-password.input';
import { UpdateUserInput } from './dto/update-user.input';
import { FileFieldsInterceptor, FileInterceptor } from '@nestjs/platform-express';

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

    @Patch('update-password')
    async updatePassword(@CurrentUser() user: JwtUser, @Body() body: UpdatePasswordInput): Promise<UserDTO> {
        const updatedUser = await this.userService.updatePassword(user.id, body.oldPassword, body.newPassword);
        return new UserDTO(updatedUser);
    }

    @Put('update-profile')
    @HttpCode(HttpStatus.OK)
    @UseInterceptors(
        FileFieldsInterceptor(
            [
                { name: 'profileImage', maxCount: 1 },
                { name: 'idProof', maxCount: 1 },
                { name: 'addressProof', maxCount: 1 },
                { name: 'photoProof', maxCount: 1 },
            ],
            {
                limits: { fileSize: 5 * 1024 * 1024 },
            }
        )
    )
    async updateProfile(
        @CurrentUser() user: JwtUser,
        @Body() body: UpdateUserInput,
        @UploadedFiles()
        files: {
            profileImage?: Express.Multer.File[];
            idProof?: Express.Multer.File[];
            addressProof?: Express.Multer.File[];
            photoProof?: Express.Multer.File[];
        }
    ) {
       const updatedUser = await this.userService.updateProfile(user.id, body, files);
       return new UserDTO(updatedUser);
    }

}
