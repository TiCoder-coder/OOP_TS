// DINH NGHIA HAM DUNG DE UPDATE ANIMAL --- KIEM TRA THONG TIN NEU DUNG THI MOI UPDATE

import { IsString, IsNumber, IsEnum, Min, IsNotEmpty, Length, IsOptional } from "class-validator";
import { Gender, HealthStatus } from "../../enums/enums";

export class UpdateAnimalDto {
    @IsString()
    @Length(3, 100)
    @IsOptional()
    id : string;

    @IsString()
    @Length(3, 100)
    @IsOptional()
    name : string;

    @IsNumber()
    @IsOptional()
    @Min(0)
    age : number;

    @IsString()
    @Length(3, 100)
    @IsOptional()
    species : string;

    @IsEnum(Gender)
    @IsOptional()
    gender : Gender;

    @IsNumber()
    @Min(0)
    @IsOptional()
    weight : number;

    @IsEnum(HealthStatus)
    @IsOptional()
    healthStatus : HealthStatus;

    @IsString()
    @Length(3, 100)
    @IsOptional()
    enclosureId : string;

}