// DINH NGHIA HAM DUNG DE TAO RA FOOD --- KIEM TRA THONG TIN NEU DUNG THI MOI TAO 

import { TypeFood } from "../../enums/enums";
import { IsString, IsEnum, IsNumber, Max, Min, IsNotEmpty, Length } from "class-validator";

export class CreateFoodDto {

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