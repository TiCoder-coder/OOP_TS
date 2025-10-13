import { validate } from "class-validator";
import { CreateManagerDto } from "../dtos/manager/createManagerDto";
import { updateManagerDto} from "../dtos/manager/updateManagerDto";
import { ManagerService } from "../services/managerService";
import {Controller, Tags, Post, Get, Put, Delete, Path, Body, SuccessResponse, Route, Security} from "tsoa";
import { Role } from "../enums/enums";
import { plainToInstance } from "class-transformer";

@Route("api/v1/managers")
@Tags("Managers")
export class ManagerController extends Controller {
    private service = new ManagerService();


    @Post()
    @Security("bearerAuth", [Role.Manager])
    @SuccessResponse(201, "Manager created")
    public async CreateManager(@Body() body: any) {

        const dto = plainToInstance(CreateManagerDto, body);
        const errors = await validate(dto);
        if (errors.length > 0){
            throw new Error ("Invalid data to create manager" + JSON.stringify(errors))
        }
        
        try {
            const manager = await this.service.create(dto)
            return {
                message: "Create manager successfully",
                data: manager,

                // In ra them ngay tao va ngay update
                createAt: new Date(),
                updateAt: new Date()
            }
        } catch (error: any){
            throw new Error ("Error creating manager: " + error.message) ;
        }
    }

    @Get()
    @Security("bearerAuth", [])
    @SuccessResponse(200, "Manager retrieved")
    public async GetManager(): Promise <any> {
        try {
            const managers = await this.service.review()
            return managers.map(e => ({
                ...e,
            }))
        } catch (error: any){
            throw new Error ("Error getting managers" + error.message)
        }
    }

    @Put("{id}")
    @Security("bearerAuth", [Role.Manager])
    @SuccessResponse(200, "Manager updated")
    public async PutFood(@Path() id: string, @Body() body: any) {
        const dto = plainToInstance(updateManagerDto, body);
        const errors = await validate(dto);
        if (errors.length > 0){
            throw new Error ("Invalid data to updating Manaegr" + JSON.stringify(dto));
        }
        try {
            const updated = await this.service.update(id, dto);
            if (!updated){
                throw new Error ("Manager not found to update!");
            }

            return {
                message: "Update manager successfully",
                data: updated,

                // In ra them ngay update
                updateAt: new Date()
            }
        } catch (error: any){
            throw Error("Error updating manager: " + error.message);
        }
    } 

    @Delete("{id}")
    @Security("bearerAuth", [Role.Manager])
    @SuccessResponse(200, "Manager deleted")
    public async DeleteManager(@Path() id: string): Promise <{message: string}>{
        try {
            const deleted = await this.service.delete(id)
            if (!deleted){
                throw new Error ("Manager not found to delete!")
            }
            return {message: "Delete manager sucessfully!"}
        } catch (error: any){
            throw new Error("Error deleting manager: " + error.message)
        }
    }
}

export default ManagerController;