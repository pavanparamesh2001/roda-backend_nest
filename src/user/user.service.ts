import { Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateUserDto } from 'src/dto/create-user.dto';
import { User, UserDocument } from 'src/schemas/user.schema';


@Injectable()
export class UserService {
  private readonly logger = new Logger(UserService.name);

constructor(
  @InjectModel(User.name) private userModel: Model<UserDocument>,
) {}



  // ➕ Create User
  async createUser(createUserDto: CreateUserDto): Promise<User> {
    try {
      this.logger.log('[createUser] Creating User');
      const newUser = new this.userModel(createUserDto);
      return await newUser.save();
    } catch (error) {
      this.logger.error('Error creating user', error);
      throw error;
    }
  }

  // 📋 Get All Users
  async getAllUsers(): Promise<User[]> {
    try {
      this.logger.log('[getAllUsers] Fetching all users');
      return await this.userModel.find().exec();
    } catch (error) {
      this.logger.error('Error fetching users', error);
      throw error;
    }
  }

  // ✏️ Update / Toggle User
  async updateUser(id: string, updateData: Partial<User>): Promise<User> {
    try {
      this.logger.log(`[updateUser] Updating user with id: ${id}`);
      const updatedUser = await this.userModel.findByIdAndUpdate(id, updateData, {
        new: true,
      });
      if (!updatedUser) {
        throw new Error('User not found');
      }
      return updatedUser;
    } catch (error) {
      this.logger.error('Error updating user', error);
      throw error;
    }
  }

  // 🗑️ Delete User
  async deleteUser(id: string): Promise<void> {
    try {
      this.logger.log(`[deleteUser] Deleting user with id: ${id}`);
      const result = await this.userModel.findByIdAndDelete(id);
      if (!result) {
        throw new Error('User not found');
      }
    } catch (error) {
      this.logger.error('Error deleting user', error);
      throw error;
    }
  }
  // user.service.ts (add these methods)
async findByEmail(email: string): Promise<User | null> {
  return this.userModel.findOne({ email: email.toLowerCase() }).exec();
}

}
