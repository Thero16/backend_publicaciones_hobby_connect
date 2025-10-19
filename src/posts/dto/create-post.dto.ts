import { IsString, IsNotEmpty, IsUUID, IsInt } from 'class-validator';

export class CreatePostDto {
  @IsInt()
  @IsNotEmpty()
  communityId: number;

  @IsUUID()
  @IsNotEmpty()
  userId: string;

  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsNotEmpty()
  content: string;
}
