// DINH NGHIA HAM DUNG DE TAO UPDATE MANAGER --- KIEM TRA THONG TIN NEU DUNG THI MOI UPDATE

import {IsString, IsNotEmpty, IsEnum, Length } from "class-validator";
import { Role } from "../../enums/enums";

export class updateManagerDto {
    @IsString()
    @Length(3, 100)
    @IsNotEmpty()
    id : string;

    @IsString()
    @Length(3, 100)
    @IsNotEmpty()
    name : string;


    @IsString()
    @Length(3, 100)
    @IsNotEmpty()
    userName: string;

    @IsEnum(Role)
    @IsNotEmpty()
    role : Role;

    @IsString()
    @Length(3, 255)
    @IsNotEmpty()
    password: string;
}