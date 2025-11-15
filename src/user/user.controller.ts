import {
  Controller,
  Post,
  Get,
  Patch,
  Delete,
  Body,
  Param,
  HttpStatus,
  HttpException,
} from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from 'src/dto/create-user.dto';
import { User } from 'src/schemas/user.schema';

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  // ➕ Create User
  @Post()
  async createUser(@Body() createUserDto: CreateUserDto) {
    try {
      const newUser = await this.userService.createUser(createUserDto);
      return {
        status: 'success',
        statusCode: HttpStatus.CREATED,
        data: { user: newUser },
      };
    } catch (error) {
      throw new HttpException(
        {
          status: 'fail',
          message: error.message || 'Error creating user',
        },
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  // 📋 Get All Users
  @Get()
  async getAllUsers() {
    try {
      const users = await this.userService.getAllUsers();
      return {
        status: 'success',
        statusCode: HttpStatus.OK,
        results: users.length,
        data: { users },
      };
    } catch (error) {
      throw new HttpException(
        {
          status: 'fail',
          message: error.message || 'Error fetching users',
        },
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  // ✏️ Update User (includes enable/disable toggle)
  @Patch(':id')
  async updateUser(@Param('id') id: string, @Body() updateData: Partial<User>) {
    try {
      const updatedUser = await this.userService.updateUser(id, updateData);
      return {
        status: 'success',
        statusCode: HttpStatus.OK,
        data: { user: updatedUser },
      };
    } catch (error) {
      throw new HttpException(
        {
          status: 'fail',
          message: error.message || 'Error updating user',
        },
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  // 🗑️ Delete User
  @Delete(':id')
  async deleteUser(@Param('id') id: string) {
    try {
      await this.userService.deleteUser(id);
      return {
        status: 'success',
        statusCode: HttpStatus.OK,
        message: 'User deleted successfully',
      };
    } catch (error) {
      throw new HttpException(
        {
          status: 'fail',
          message: error.message || 'Error deleting user',
        },
        HttpStatus.BAD_REQUEST,
      );
    }
  }
}
