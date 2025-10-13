// DINH NGHIA HAM DUNG DE TAO UPDATE THONG TIN ENCLOSURE --- KIEM TRA THONG TIN NEU DUNG THI MOI UPDATE

import { Climate } from '../../enums/enums';
import { IsString, IsEnum, IsNumber, Min, IsNotEmpty,Length,IsOptional } from "class-validator";

export class UpdateEnclosureDto {
    @IsString()
    @Length(3, 100)
    @IsOptional()
    idEnclosure : string;

    @IsString()
    @Length(3, 100)
    @IsOptional()
    nameEnclosure : string;

    @IsString()
    @Length(3, 50)
    @IsOptional()
    areaSize : string;

    @IsEnum(Climate)
    @IsOptional()
    climate : Climate;

    @IsNumber() 
    @IsOptional()
    @Min(0)
    capacity : number;

}