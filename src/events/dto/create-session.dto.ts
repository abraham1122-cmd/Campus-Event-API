

import { IsString, IsNotEmpty, IsDateString, IsNumber

 } from "class-validator";

 export class CreateSessionDto {


    @IsNumber()
    @IsNotEmpty()
    id!: number;

    @IsString()
    @IsNotEmpty()
    title!: string;

    @IsString()
    @IsNotEmpty()
    eventId!: string;

    @IsString()
    @IsNotEmpty()
    startAt!: string;

    @IsString()
    @IsNotEmpty()
    endAt!: string;

    @IsString()
    @IsNotEmpty()
    room!: string;


    
 }