// TANG CONTROLLER authController NAY DUNG DE LOGIN LAN DAU TIEN CHO MANAGER --- SAU KHI LOGIN THANH CONG SE TRA VE 1 TOKEN DE TAO CAC LOP TIEP THEO

import { Controller, Route, Tags, Post, Body, SuccessResponse } from "tsoa";
import jwt from "jsonwebtoken";
import { ManagerService } from "../services/managerService";
import { LoginDto } from "../dtos/auth/loginDto";
import { validate } from "class-validator";

@Route("api/v1/auth")
@Tags("Auth")
export class AuthController extends Controller {
    private service = new ManagerService();                                                         // Tao ra mot doi tuong manager private

    @Post("login")
    @SuccessResponse(200, "Login")
    public async login(@Body() dto: LoginDto) {

        try{
            const SECRET_KEY = process.env.SECRET_KEY || "fallback_secret_key";
            const loginDto = Object.assign(new LoginDto(), dto);
            const errors = await validate(loginDto);
            if (errors.length > 0) {
                throw new Error("Invalid input: " + JSON.stringify(errors));
            }

            const payload = await this.service.authenticate(loginDto.userName, loginDto.password);
            if (!payload) {
                throw new Error("Invalid credentials!");
            }

            const token = jwt.sign(payload, SECRET_KEY, { expiresIn: "1h" });
            return { message: "Login successful", token, user: payload };
        } catch (error){
            console.error("Login error:", error);
            throw new Error("Something went wrong!");
        }
    }
}

export default AuthController;