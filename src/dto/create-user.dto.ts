import { IsEmail, IsNotEmpty, IsOptional, IsArray } from 'class-validator';

export class CreateUserDto {
  @IsNotEmpty()
  readonly name: string;

  @IsEmail()
  readonly email: string;

  @IsNotEmpty()
  readonly password: string;

  @IsOptional()
  readonly profile?: {
    firstName?: string;
    lastName?: string;
    avatar?: string;
    bio?: string;
    address?: {
      streetName?: string;
      city?: string;
      state?: string;
      country?: string;
      zip?: string;
    };
  };

  @IsOptional()
  @IsArray()
  readonly roles?: string[];

  @IsOptional()
  readonly active?: boolean;
}
