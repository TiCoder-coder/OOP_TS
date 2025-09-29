// DINH NGHIA HAM DUNG DE TAO RA FEEDRECORD --- KIEM TRA THONG TIN NEU DUNG THI MOI TAO 

import { IsString, MaxLength, IsNumber, Min, IsDate, IsNotEmpty } from "class-validator";

export class CreateFeedRecordDto {
    @IsString()
    @MaxLength(100)
    @IsNotEmpty()
    idFeedRecord!: string;

    @IsString()
    @MaxLength(100)
    @IsNotEmpty()
    animalIdFeedRecord!: string;

    @IsString()
    @MaxLength(100)
    @IsNotEmpty()
    foodId!: string;

    @IsNumber()
    @Min(0)
    @IsNotEmpty()
    quantity!: number;

    //@IsDate()
    @IsNotEmpty()
    feedAt!: Date;

    constructor(data: any) {
        data = data || {};
        this.idFeedRecord = data.idFeedRecord;
        this.animalIdFeedRecord = data.animalIdFeedRecord;
        this.foodId = data.foodId;
        this.quantity = data.quantity;
        this.feedAt = data.feedAt;
    }
}
