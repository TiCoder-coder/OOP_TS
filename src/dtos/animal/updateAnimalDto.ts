// DINH NGHIA HAM DUNG DE UPDATE ANIMAL --- KIEM TRA THONG TIN NEU DUNG THI MOI UPDATE

import { IsString, IsNumber, IsEnum, Min, IsNotEmpty, Length } from "class-validator";
import { Gender, HealthStatus } from "../../enums/enums";

export class UpdateAnimalDto {
    @IsString()
    @Length(3, 100)
    @IsNotEmpty()
    id : string;

    @IsString()
    @Length(3, 100)
    @IsNotEmpty()
    name : string;

    @IsNumber()
    @IsNotEmpty()
    @Min(0)
    age : number;

    @IsString()
    @Length(3, 100)
    @IsNotEmpty()
    species : string;

    @IsEnum(Gender)
    @IsNotEmpty()
    gender : Gender;

    @IsNumber()
    @Min(0)
    @IsNotEmpty()
    weight : number;

    @IsEnum(HealthStatus)
    @IsNotEmpty()
    healthStatus : HealthStatus;

    @IsString()
    @Length(3, 100)
    @IsNotEmpty()
    enclosureId : string;

    @IsNotEmpty()
    createAt : Date;


    @IsNotEmpty()
    updateAt : Date;

}