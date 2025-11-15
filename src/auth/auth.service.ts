// src/auth/auth.service.ts

import { Injectable, UnauthorizedException, Logger } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UserService } from 'src/user/user.service';
import { User, UserDocument } from 'src/schemas/user.schema';
import { LoginDto } from 'src/dto/login.dto';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    private readonly userService: UserService,
    private readonly jwtService: JwtService
  ) {}

  // Validate user credentials
  async validateUser(email: string, password: string): Promise<UserDocument | null> {
    const user = (await this.userService.findByEmail(email)) as UserDocument;

    if (!user) return null;

    const isMatch = await user.comparePassword(password);
    if (!isMatch) return null;

    return user; // return full user (schema instance)
  }

  // LOGIN → returns token + user
  async login(loginDto: LoginDto) {
    const userDoc = await this.validateUser(loginDto.email, loginDto.password);

    if (!userDoc) {
      throw new UnauthorizedException('Invalid email or password');
    }

    const userObj = userDoc.toObject();

    // ⭐ FIX 1: Always force roles to be an array
    const roles = Array.isArray(userObj.roles)
      ? userObj.roles
      : userObj.roles
      ? [userObj.roles]
      : [];

    // ⭐ FIX 2: Never allow empty roles → default to ['agent']
    const normalizedRoles = roles.length ? roles : ['agent'];

    // Log the roles for debugging
    this.logger.log(`User logged in: ${userObj.email}, roles = ${JSON.stringify(normalizedRoles)}`);

    const payload = {
      sub: userObj._id,
      email: userObj.email,
      roles: normalizedRoles,
    };

    const accessToken = await this.jwtService.signAsync(payload);

    // Remove password before sending response
    delete userObj.password;

    return {
      status: 'success',
      message: 'Login successful',
      data: {
        user: { ...userObj, roles: normalizedRoles },
        accessToken,
      },
    };
  }
}

