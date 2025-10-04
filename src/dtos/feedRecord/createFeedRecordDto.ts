// DINH NGHIA HAM DUNG DE TAO RA FEEDRECORD --- KIEM TRA THONG TIN NEU DUNG THI MOI TAO 

import { IsString, IsNumber, Min, IsNotEmpty, Length } from "class-validator";

export class CreateFeedRecordDto {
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
