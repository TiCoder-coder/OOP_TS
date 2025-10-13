// DINH NGHIA HAM DUNG DE TAO UPDATE MANAGER --- KIEM TRA THONG TIN NEU DUNG THI MOI UPDATE

import {IsString, IsNotEmpty, IsEnum, Length, IsOptional } from "class-validator";
import { Role } from "../../enums/enums";

export class updateManagerDto {
    @IsString()
    @Length(3, 100)
    @IsOptional()
    id : string;

    @IsString()
    @Length(3, 100)
    @IsOptional()
    name : string;


    @IsString()
    @Length(3, 100)
    @IsOptional()
    userName: string;

    @IsEnum(Role)
    @IsOptional()
    role : Role;

    @IsString()
    @Length(3, 255)
    @IsOptional()
    password: string;
}