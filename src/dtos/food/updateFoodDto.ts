// DINH NGHIA HAM DUNG DE TAO UPDATE FOOD --- KIEM TRA THONG TIN NEU DUNG THI MOI UPDATE

import { TypeFood } from "../../enums/enums";
import { IsString, IsEnum, IsNumber, Min, Max, IsNotEmpty, Length, IsOptional } from "class-validator";

export class UpdateFoodDto {

    @IsString()
    @Length(3, 100)
    @IsOptional()
    idFood : string;

    @IsString()
    @IsOptional()
    @Length(3, 100)
    nameFood : string;

    @IsEnum(TypeFood)
    @IsOptional()
    typeFood : TypeFood;

    @IsNumber()
    @Min(0)
    @Max(300)
    @IsOptional()
    caloriesPerUnit : number;

}