// DINH NGHIA HAM DUNG DE UPDATE ANIMAL --- KIEM TRA THONG TIN NEU DUNG THI MOI UPDATE

import { IsString, IsNumber, IsEnum, IsDate, MaxLength, Min, IsNotEmpty } from "class-validator";
import { Gender, HealthStatus } from "../../enums/enums";

export class UpdateAnimalDto {
    @IsString()
    @MaxLength(100)
    @IsNotEmpty()
    id ?: string;

    @IsString()
    @MaxLength(100)
    @IsNotEmpty()
    name ?: string;

    @IsNumber()
    @IsNotEmpty()
    @Min(0)
    age ?: number;

    @IsString()
    @MaxLength(100)
    @IsNotEmpty()
    species ?: string;

    @IsEnum(Gender)
    @IsNotEmpty()
    gender ?: Gender;

    @IsNumber()
    @Min(0)
    @IsNotEmpty()
    weight ?: number;

    @IsEnum(HealthStatus)
    @IsNotEmpty()
    healthStatus ?: HealthStatus;

    @IsString()
    @MaxLength(100)
    @IsNotEmpty()
    enclosureId ?: string;

    //@IsDate()
    @IsNotEmpty()
    createAt ?: Date;

    //@IsDate()
    @IsNotEmpty()
    updateAt ?: Date;

    constructor(data: any) {
      data = data || {};
      this.id = data.id;
      this.name = data.name;
      this.age = data.age;
      this.species = data.species;
      this.gender = data.gender;
      this.weight = data.weight;
      this.healthStatus = data.healthStatus;
      this.enclosureId = data.enclosureId;
      this.createAt = data.createAt;
      this.updateAt = data.updateAt;
    }
}