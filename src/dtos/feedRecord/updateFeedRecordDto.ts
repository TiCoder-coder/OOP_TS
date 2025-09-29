// DINH NGHIA HAM DUNG DE TAO UPDATE FEEDRECORD --- KIEM TRA THONG TIN NEU DUNG THI MOI UPDATE

import { IsString, MaxLength, IsNumber, Min, Max, IsDate, IsNotEmpty } from "class-validator";

export class UpdateFeedRecordDto {
    @IsString()
    @MaxLength(100)
    @IsNotEmpty()
    idFeedRecord ?: string;

    @IsString()
    @MaxLength(100)
    @IsNotEmpty()
    animalIdFeedRecord ?: string;

    @IsString()
    @MaxLength(100)
    @IsNotEmpty()
    foodId ?: string;

    @IsNumber()
    @Min(0)
    @Max(300)
    @IsNotEmpty()
    quantity ?: number;

    //@IsDate()
    @IsNotEmpty()
    feedAt ?: Date;

    constructor(data: any) {
        data = data || {};
        this.idFeedRecord = data.idFeedRecord;
        this.animalIdFeedRecord = data.animalIdFeedRecord;
        this.foodId = data.foodId;
        this.quantity = data.quantity;
        this.feedAt = data.feedAt;
    }
}
