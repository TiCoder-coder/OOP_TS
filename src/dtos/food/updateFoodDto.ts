// DINH NGHIA HAM DUNG DE TAO UPDATE FOOD --- KIEM TRA THONG TIN NEU DUNG THI MOI UPDATE

import { TypeFood } from "../../enums/enums";
import { IsString, IsEnum, IsNumber, MaxLength, Min, Max, IsNotEmpty } from "class-validator";

export class UpdateFoodDto {

    @IsString()
    @MaxLength(100)
    @IsNotEmpty()
    idFood ?: string;

    @IsString()
    @IsNotEmpty()
    @MaxLength(100)
    nameFood ?: string;

    @IsEnum(TypeFood)
    @IsNotEmpty()
    typeFood ?: TypeFood;

    @IsNumber()
    @Min(0)
    @Max(300)
    @IsNotEmpty()
    caloriesPerUnit ?: number;

    constructor(data: any) {
        data = data || {};
        this.idFood = data.idFood;
        this.nameFood = data.nameFood;
        this.typeFood = data.typeFood;
        this.caloriesPerUnit = data.caloriesPerUnit;
    }
}