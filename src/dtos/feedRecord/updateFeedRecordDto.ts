// DINH NGHIA HAM DUNG DE TAO UPDATE FEEDRECORD --- KIEM TRA THONG TIN NEU DUNG THI MOI UPDATE

import { IsString, IsNumber, Min, IsNotEmpty, Length } from "class-validator";

export class UpdateFeedRecordDto {
    @IsString()
    @Length(3, 100)
    @IsNotEmpty()
    idFeedRecord : string;

    @IsString()
    @Length(3, 100)
    @IsNotEmpty()
    animalIdFeedRecord : string;

    @IsString()
    @Length(3, 100)
    @IsNotEmpty()
    foodId : string;

    @IsNumber()
    @Min(0)
    @IsNotEmpty()
    quantity : number;

    @IsNotEmpty()
    feedAt : Date;

}
