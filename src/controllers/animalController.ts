// TANG CONTROLLER CHO animals CHUA CAC API POST, GET, PUT, DELETE DE TAO, THEM, XEM, XOA MOT animal (POST, PUT, DELETE CHI CO MANAGER MOI DUOC SU DUNG)


import {validate} from "class-validator"
import { CreateAnimalDto } from "../dtos/animal/createAnimalDto"
import { UpdateAnimalDto } from "../dtos/animal/updateAnimalDto"
import { AnimalService } from "../services/animalService"
import {Controller, Get, Post, Put, Delete, Route, Body, Path, SuccessResponse, Tags, Security} from "tsoa";
// Controller: dinh nghia mot lop la controller, Route: nhom cac duong dan thanh duong dan chinh, Tag: nhom cac API trong swagger
//  Path: lay tham so URL, Body: lay du lieu body
import { Role } from "../enums/enums";
import { plainToInstance } from "class-transformer";

@Route("api/v1/animals")                                                  // Tat ca cac route deu bat dau bang ap1/v1/animals
@Tags("Animals")                                                         // Nhom cac API lai nam trong tab Animals
export class AnimalsController extends Controller {                     // Ke thua tu Controller de co the su dung decorator (tu dong lien ket route -> controller -> swagger.json)
    private service = new AnimalService()                              // Tao mot instance rieng cho class nay de su dung CRUD cua animalService


    // API POST
    @Post()
    @Security("bearerAuth", [Role.Manager])                                                             // XAC THUC TOKEN --- chi co manager moi duoc su dung
    @SuccessResponse(201, "Animal created")                                                            // In ra trang thai dang xu li
    public async PostAnimals(@Body() body: any) {
        const dto = plainToInstance(CreateAnimalDto, body);
        // Kiem tra type data cua dto
        const errors = await validate(dto);

        if (errors.length > 0){
            throw new Error ("Invalid data: " + JSON.stringify(errors));
        }
        try {

            // Goi ham create de chen du lieu vao database
            const animals = await this.service.create(dto);

            // Neu post thanh cong thi tra ve thong diep kem theo ngay khoi tao va ngay update
            return {
                message: "Created animal successfully!",
                data: animals,

                // In ra them ngay tao va ngay update
                createAt: new Date(),
                updateAt: new Date()
            }
        } catch (error: any){
            throw new Error("Error creating animal: " + error.message);
        }
    }

    // API GET
    @Get()
    @Security("bearerAuth", [])
    @SuccessResponse(200, "Get retrieved")
    public async GetAnimals(): Promise <any> {
        try {
            const animals = await this.service.review();

            // Duyet qua tung animal va tra ve thong tin
            return animals.map(e => ({
                ...e,                                                                    // Copy thong tin de in ra
            }));
        } catch(error: any) {
            throw new Error ("Error getting animals: " + error.message)
        }
    }

    // API PUT 
    @Put("{id}")
    @Security("bearerAuth", [Role.Manager])
    @SuccessResponse(200, "Animals updated")
    public async PutAnimals(@Path() id: string, @Body() body: any) {
        const dto = plainToInstance(UpdateAnimalDto, body);
        const errors = await validate(dto);

        if (errors.length > 0){
            throw new Error ("Invalid data for updating: " + JSON.stringify(errors));
        }

        try{

            // Update thong tin cho animal
            const updated = await this.service.update(id, dto);
            if (!updated){
                throw new Error("Animal can not found to update!");
            }

            // Tra ve update thanh cong va in ra thong tin update
            return {
                message: "Updated animal successfully",
                data: updated,

                // In ra them ngay update
                updateAt: new Date()
            }
        } catch (error: any){
            throw new Error("Error updating animal: " + error.message);
        }
    }

    // API DELETE
    @Delete("{id}")
    @Security("bearerAuth", [Role.Manager])
    @SuccessResponse(200, "Aniamal deleted")
    public async DeleteAnimal(@Path() id: string): Promise <{message: string}> {
        try {

            // Delete animal
            const deleted = await this.service.delete(id);

            if (!deleted){
                throw new Error ("Animal not found to delete!")
            }
            return {message: "Delete animal successfully"}
        } catch (error: any){
            throw new Error("Error deleting animal: " + error.message)
        }
    }
}

export default AnimalsController;