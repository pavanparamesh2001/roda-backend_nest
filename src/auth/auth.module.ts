import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { JwtModuleOptions } from '@nestjs/jwt/dist/interfaces';
import { PassportModule } from '@nestjs/passport';
import { ConfigModule, ConfigService } from '@nestjs/config';

import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { JwtStrategy } from './jwt.strategy';
import { UserModule } from 'src/user/user.module';
import { JwtAuthGuard } from './jwt-auth.guard';
import { RolesGuard } from './roles.guard';

@Module({
  imports: [
    // ✅ REQUIRED so JwtStrategy can inject ConfigService
    ConfigModule,

    PassportModule,

    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],

      useFactory: async (
        config: ConfigService,
      ): Promise<JwtModuleOptions> => {
        const secret = config.get<string>('JWT_SECRET') ?? 'DEFAULT_SECRET';
        const expiresIn = config.get<string>('JWT_EXPIRES_IN') ?? '1h';

        return {
          secret,
          signOptions: {
            expiresIn: expiresIn as any,
          },
        };
      },
    }),

    // User service provider
    UserModule,
  ],

  controllers: [AuthController],

  providers: [
    AuthService,
    JwtStrategy,     // Injects ConfigService ✔
    JwtAuthGuard,
    RolesGuard,
  ],

  exports: [AuthService],
})
export class AuthModule {}








