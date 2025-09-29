// DINH NGHIA HAM DUNG DE TAO UPDATE STAFF --- KIEM TRA THONG TIN NEU DUNG THI MOI UPDATE

import { IsString, MaxLength,IsOptional, IsNotEmpty } from "class-validator";

export class UpdateStaffDto {

    @IsOptional()
    @IsString()
    @MaxLength(100)
    @IsNotEmpty()
    id?: string;

    @IsOptional()
    @IsString()
    @MaxLength(100)
    @IsNotEmpty()
    name?: string;

    constructor(data: any) {
        data = data || {};
        this.id = data.id;
        this.name = data.name;
    }
}