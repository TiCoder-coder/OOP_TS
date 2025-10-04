// DINH NGHIA HAM DUNG DE TAO UPDATE FOOD --- KIEM TRA THONG TIN NEU DUNG THI MOI UPDATE

import { TypeFood } from "../../enums/enums";
import { IsString, IsEnum, IsNumber, Min, Max, IsNotEmpty, Length } from "class-validator";

export class UpdateFoodDto {

    @IsString()
    @Length(3, 100)
    @IsNotEmpty()
    idFood : string;

    @IsString()
    @IsNotEmpty()
    @Length(3, 100)
    nameFood : string;

    @IsEnum(TypeFood)
    @IsNotEmpty()
    typeFood : TypeFood;

    @IsNumber()
    @Min(0)
    @Max(300)
    @IsNotEmpty()
    caloriesPerUnit : number;

}