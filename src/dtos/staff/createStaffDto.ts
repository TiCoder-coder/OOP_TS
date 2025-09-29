// DINH NGHIA HAM DUNG DE TAO RA STAFF --- KIEM TRA THONG TIN NEU DUNG THI MOI TAO 

import { IsNotEmpty, IsString, MaxLength } from "class-validator";

export class CreateStaffDto {
    @IsString()
    @MaxLength(100)
    @IsNotEmpty()
    id!: string;

    @IsString()
    @MaxLength(100)
    @IsNotEmpty()
    name!: string;

    constructor(data: any) {
        data = data || {};
        this.id = data.id;
        this.name = data.name;
    }
}