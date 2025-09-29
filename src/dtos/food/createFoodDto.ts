// DINH NGHIA HAM DUNG DE TAO RA FOOD --- KIEM TRA THONG TIN NEU DUNG THI MOI TAO 

import { TypeFood } from "../../enums/enums";
import { IsString, IsEnum, IsNumber, Max, MaxLength, Min, IsNotEmpty} from "class-validator";

export class CreateFoodDto {

    @IsString()
    @MaxLength(100)
    @IsNotEmpty()
    idFood!: string;

    @IsString()
    @IsNotEmpty()
    @MaxLength(100)
    nameFood!: string;

    @IsEnum(TypeFood)
    @IsNotEmpty()
    typeFood!: TypeFood;

    @IsNumber()
    @Min(0)
    @Max(300)
    @IsNotEmpty()
    caloriesPerUnit!: number;

    constructor(data: any) {
        data = data || {};
        this.idFood = data.idFood;
        this.nameFood = data.nameFood;
        this.typeFood = data.typeFood;
        this.caloriesPerUnit = data.caloriesPerUnit;
    }
}