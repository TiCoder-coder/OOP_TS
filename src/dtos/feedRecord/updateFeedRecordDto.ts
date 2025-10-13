// DINH NGHIA HAM DUNG DE TAO UPDATE FEEDRECORD --- KIEM TRA THONG TIN NEU DUNG THI MOI UPDATE

import { IsString, IsNumber, Min, IsNotEmpty, Length, IsOptional } from "class-validator";

export class UpdateFeedRecordDto {
    @IsString()
    @Length(3, 100)
    @IsOptional()
    idFeedRecord : string;

    @IsString()
    @Length(3, 100)
    @IsOptional()
    animalIdFeedRecord : string;

    @IsString()
    @Length(3, 100)
    @IsOptional()
    foodId : string;

    @IsNumber()
    @Min(0)
    @IsOptional()
    quantity : number;

}
