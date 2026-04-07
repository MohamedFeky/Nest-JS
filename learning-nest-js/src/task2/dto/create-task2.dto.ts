import { IsNotEmpty, IsString, IsOptional, MinLength } from 'class-validator';

export class CreateTask2Dto {
  @IsString()
  @IsNotEmpty()
  @MinLength(3)
  title!: string;

  @IsString()
  @IsOptional()
  description?: string;
}