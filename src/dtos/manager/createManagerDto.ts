// DINH NGHIA HAM DUNG DE TAO RA MANAGER --- KIEM TRA THONG TIN NEU DUNG THI MOI TAO 

import { CreateStaffDto } from "../staff/createStaffDto";
import { Equals, IsNotEmpty } from "class-validator";

export class CreateManagerDto extends CreateStaffDto {

    @Equals("Manager")
    @IsNotEmpty()
    role!: "Manager";

    constructor(data: any) {
        super(data);
        data = data || {};
        this.role = data.role || "Manager";
    }
}