import { UserEntity, UserEntityDocument } from '@faizudheen/shared/dist/users/schemas/user.schema';
import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateUserInput } from './dto/create-user.input';
import { ModuleEntity, UserDTO, UserGroup, UserGroupDocument } from '@faizudheen/shared';
import * as bcrypt from 'bcrypt'

@Injectable()
export class UserService {
    constructor(
        @InjectModel(UserEntity.name)
        private readonly userModel: Model<UserEntityDocument>,
        @InjectModel(UserGroup.name)
        private readonly userGroupModel: Model<UserGroupDocument>
    ){}

    async createUser(input: CreateUserInput){
        const userGroup = await this.findUserGroupByName("Employee")
        if(!userGroup){
            throw new NotFoundException("Currently Employee creation not available. User group not found")
        }
        const exists = await this.findUserByEmail(input.email)
        if(exists){
            throw new BadRequestException("User already exists")
        }
        const user = await this.userModel.create({
            ...input,
            password:bcrypt.hashSync(input.password,12),
            role: userGroup._id.toString()
        })
        const createdUser = await user.save();
        const populatedUser = await this.findById(createdUser._id.toString())
        return {
            user: createdUser,
            populatedUser: new UserDTO(populatedUser!),
        }
    }

    async findUserGroupByName(name: string){
        const userGroup = await this.userGroupModel.findOne({name})
        return userGroup
    }

    async findUserByEmail(email: string){
        const user = await this.userModel.findOne({email}).populate({
                path: 'role',
                populate: {
                    path: 'modules',
                    model: ModuleEntity.name,
                },
            })
            .populate('documents')
            .exec()
        return user
    }

    async findById(id: string){
        const user = await this.userModel.findById(id)
         .populate({
                path: 'role',
                populate: {
                    path: 'modules',
                    model: ModuleEntity.name,
                },
            })
            .populate('documents')
        return user
    }


}
