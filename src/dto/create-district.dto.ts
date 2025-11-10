import { IsNotEmpty, IsString } from 'class-validator';

export class CreateDistrictDto {
  @IsNotEmpty()
  @IsString()
  name: string;

  @IsNotEmpty()
  @IsString()
  state: string; // this will hold the ObjectId of the selected state
}
