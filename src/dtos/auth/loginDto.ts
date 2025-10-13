// DTO DUNG DE VALIDATE CHO THONG TIN USERNAME VA PASSWORD CUA STAFF VA MANAGER MOI

import { IsNotEmpty, IsString, MinLength } from "class-validator";

export class LoginDto {
  @IsString()
  @IsNotEmpty()
  userName : string;

  @IsString()
  @IsNotEmpty()
  @MinLength(6)
  password : string;
}
