import { IsNotEmpty, IsString } from 'class-validator';

export class CreateIssueDto {
  @IsNotEmpty()//Ensures that the field is not empty (it cannot be null, undefined, or an empty string ""
  @IsString()//Ensures that the value is of type string.
  name: string;

  @IsNotEmpty()
  @IsString()
  description: string;

  image?: string;
}
