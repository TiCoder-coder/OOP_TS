// DINH NGHIA HAM DUNG DE TAO RA ENCLOSURE --- KIEM TRA THONG TIN NEU DUNG THI MOI TAO 

import { Climate } from '../../enums/enums';
import { IsString, IsEnum, IsNumber, Min, IsNotEmpty, Length } from "class-validator";

export class CreateEnclosureDto {
    @IsString()
    @Length(3, 100)
    @IsNotEmpty()
    idEnclosure : string;

    @IsString()
    @Length(3, 100)
    @IsNotEmpty()
    nameEnclosure : string;

    @IsString()
    @Length(3, 50)
    @IsNotEmpty()
    areaSize : string;

    @IsEnum(Climate)
    @IsNotEmpty()
    climate : Climate;

    @IsNumber() 
    @IsNotEmpty()
    @Min(0)
    capacity : number;

}