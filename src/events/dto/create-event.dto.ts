



import {
  IsString,
  IsNotEmpty,
  // IsDateString,
  IsBoolean,
  IsUrl,
  IsOptional
} from 'class-validator';

export class CreateEventDto {
  @IsString()
  @IsNotEmpty()
  title!: string;

  @IsUrl()
  image: string;

  @IsString()
  @IsNotEmpty()
  description!: string;

  @IsString()
  @IsNotEmpty()
  location!: string;

  @IsString()
  @IsNotEmpty()
  eventDate!: string;

  @IsString()
  @IsNotEmpty()
  category!: string;

  @IsBoolean()
  isPublished!: boolean;
  
  @IsString()
  @IsNotEmpty()
  organizerId!: string;

    @IsString()
  @IsNotEmpty()
  sessions!: [];

  @IsOptional()
  @IsString()
  posterUrl?: string;

}