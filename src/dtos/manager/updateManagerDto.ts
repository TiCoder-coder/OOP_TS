// DINH NGHIA HAM DUNG DE TAO UPDATE MANAGER --- KIEM TRA THONG TIN NEU DUNG THI MOI UPDATE

import { UpdateStaffDto } from "../staff/updateStaffDto";
import {Equals, IsNotEmpty, IsOptional} from "class-validator";

export class updateManagerDto extends UpdateStaffDto {

    @IsOptional()
    @Equals("Manager")
    @IsNotEmpty()
    role?: "Manager";

    constructor(data: any) {
        super(data);
        data = data || {};
        this.role = data.role || "Manager";
    }
}