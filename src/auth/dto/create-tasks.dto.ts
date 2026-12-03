


import { IsNotEmpty, IsString, IsDateString, IsNumber, 
    IsOptional, MaxLength, MinLength } from "class-validator"



export class CreateTasksDto {


    @IsNumber()
    @IsNotEmpty()
    id: number;

    @IsString()
    @IsNotEmpty()
    @MinLength(2)
    @MaxLength(120)
    title!: string;

    @IsString()
    @IsOptional()
    @MaxLength(500)
    description?: string;

    @IsNumber()
    @IsNotEmpty()
    ownerId!: number;

    @IsDateString()
    @IsNotEmpty()
    createdAt!: Date;

    @IsDateString()
    @IsNotEmpty()
    updatedAt!: Date;

}
