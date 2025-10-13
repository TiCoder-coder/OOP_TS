import { CreateFoodDto } from "../dtos/food/createFoodDto"
import { UpdateFoodDto } from "../dtos/food/updateFoodDto"
import {validate} from "class-validator"
import { FoodService } from "../services/foodService"
import {Controller, Tags, Post, Get, Put, Delete, Path, Body, SuccessResponse, Route, Security} from "tsoa"
import { Role } from "../enums/enums"
import { plainToInstance } from "class-transformer"

@Route("api/v1/foods")
@Tags("Foods")
export class FoodController extends Controller {
    private service = new FoodService();

    @Post()
    @Security("bearerAuth", [Role.Manager])
    @SuccessResponse(201, "Food created")
    public async CreateFood(@Body() body: any) {
        const dto = plainToInstance(CreateFoodDto, body);
        const errors = await validate(dto);
        if (errors.length > 0){
            throw new Error ("Invalid data to create food" + JSON.stringify(errors))
        }
        try {
            const food = await this.service.create(dto)
            return {
                message: "Create food successfully",
                data: food,

                // In ra them ngay tao va ngay update
                createAt: new Date(),
                updateAt: new Date()
            }
        } catch (error: any){
            throw new Error ("Error creating food: " + error.message) ;
        }
    }

    @Get()
    @Security("bearerAuth", [])
    @SuccessResponse(200, "Food retrieved")
    public async GetFood(): Promise <any> {
        try {
            const foods = await this.service.review()
            return foods.map(e => ({
                ...e,
            }))
        } catch (error: any){
            throw new Error ("Error getting foods" + error.message)
        }
    }

    @Put("{id}")
    @Security("bearerAuth", [Role.Manager])
    @SuccessResponse(200, "Food updated")
    public async PutFood(@Path() id: string, @Body() body: any) {
        const dto = plainToInstance(UpdateFoodDto, body);
        const errors = await validate(dto);
        if (errors.length > 0){
            throw new Error ("Invalid data to updating Foods" + JSON.stringify(dto));
        }
        try {
            const updated = await this.service.update(id, dto);
            if (!updated){
                throw new Error ("Food not found");
            }

            return {
                message: "Update food successfully",
                data: updated,

                // In ra them ngay update
                updateAt: new Date()
            }
        } catch (error: any){
            throw new Error("Error updating food: " + error.message);
        }
    } 

    @Delete("{id}")
    @Security("bearerAuth", [Role.Manager])
    @SuccessResponse(200, "Food deleted")
    public async DeleteFood(@Path() id: string): Promise <{message: string}>{
        try {
            const deleted = await this.service.delete(id)
            if (!deleted){
                throw new Error ("Food not found to delete!")
            }
            return {message: "Delete food sucessfully"}
        } catch (error: any){
            throw new Error("Error deleting food: " + error.message)
        }
    }
}

export default FoodController;