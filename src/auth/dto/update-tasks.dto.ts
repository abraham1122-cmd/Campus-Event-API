

import { IsString, IsOptional, MaxLength, IsNotEmpty } from "class-validator";


export class UpdateTasksDto {

    @IsString()
    @IsNotEmpty()
    title: string;


    @IsString()
    @IsOptional()
    @MaxLength(500)
    description?: string;
}