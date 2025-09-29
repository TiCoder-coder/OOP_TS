// DINH NGHIA HAM DUNG DE TAO RA ENCLOSURE --- KIEM TRA THONG TIN NEU DUNG THI MOI TAO 

import { Climate } from '../../enums/enums';
import { IsString, IsEnum, IsNumber, MaxLength, Min, IsNotEmpty } from "class-validator";

export class CreateEnclosureDto {
    @IsString()
    @MaxLength(100)
    @IsNotEmpty()
    idEnclosure!: string;

    @IsString()
    @MaxLength(100)
    @IsNotEmpty()
    nameEnclosure!: string;

    @IsString()
    @MaxLength(50)
    @IsNotEmpty()
    areaSize!: string;

    @IsEnum(Climate)
    @IsNotEmpty()
    climate!: Climate;

    @IsNumber() 
    @IsNotEmpty()
    @Min(0)
    capacity!: number;

    constructor(data: any) {
        data = data || {};
        this.idEnclosure = data.idEnclosure;
        this.nameEnclosure = data.nameEnclosure;
        this.areaSize = data.areaSize;
        this.climate = data.climate;
        this.capacity = data.capacity;
    }
}