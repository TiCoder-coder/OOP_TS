import {validate} from "class-validator";                                                      // dung de kiem tra tinh hop le cua du lieu trong DTO
import {CreateEnclosureDto} from "../dtos/enclosure/createEnclosureDto";
import {UpdateEnclosureDto} from "../dtos/enclosure/updateEnclosureDto";
import {EnclosureService} from "../services/enclosureService";
import {Post, Controller, Route, Security, SuccessResponse, Get, Put, Path, Delete, Tags, Body} from "tsoa"
// Controller: dinh nghia mot lop la controller, Route: nhom cac duong dan thanh duong dan chinh, Tag: nhom cac API trong swagger
//  Path: lay tham so URL, Body: lay du lieu body
import { Role } from "../enums/enums";
import { plainToInstance } from "class-transformer";


@Route("api/v1/enclosures")                                                               // Tat ca cac route deu bat dau bang ap1/v1/enclosures
@Tags("Enclosures")                                                                      // Nhom cac API lai nam trong tab Enclosures
export class EnclosureController extends Controller {                                   // Ke thua tu Controller de co the su dung decorator (tu dong lien ket route -> controller -> swagger.json)
    private service = new EnclosureService();                                          // Tao mot instance rieng cho class nay de su dung CRUD cua EnclosureSerive


    // API POST
    @Post()
    @Security("bearerAuth", [Role.Manager])                                                                                         // XAC THUC TOKEN
    @SuccessResponse(201, "Enclosure created")                                                                                     // In ra trang thai dang xu li
    public async PostEnclosure(@Body() body: any) {

        const dto = plainToInstance(CreateEnclosureDto, body);
        // Kiem tra type data cua dto
        const errors = await validate(dto);

        if (errors.length > 0){
            throw new Error(`Invalid data: ` + JSON.stringify(errors));
        }
        try {

            // Goi ham create de chen du lieu vao database
            const enclosure = await this.service.create(dto);

            // Neu post thanh cong thi tra ve thong diep kem theo ngay khoi tao va ngay update
            return {
                message: "Created enclosure successfully!",
                data: enclosure,

                // In ra them ngay tao va ngay update
                createAt: new Date(),
                updateAt: new Date()
            };
        } catch (error: any){
            throw new Error("Error creating enclosure: " + error.message);
        }
    }


    // API GET
    @Get()
    @Security("bearerAuth", [])
    @SuccessResponse(200, "Enclosure retrieved")
    public async GetEnclosure(): Promise<any> {
        try {
            const enclosures = await this.service.review();

            // Duyet qua tung enclosure va tra ve thong tin kem theo ngay tao va ngay update
            return enclosures.map(e => ({
                ...e,

            }));
        } catch (error: any){
            throw new Error("Error getting enclosures: " + error.message);
        }
    }

    // API PUT 
    @Put("{id}")
    @Security("bearerAuth", [Role.Manager])
    @SuccessResponse(200, "Enclosure updated")
    public async PutEnclosure(@Path() id: string, @Body() body: any) {
        const dto = plainToInstance(UpdateEnclosureDto, body);

        const errors = await validate(dto);

        if (errors.length > 0){
            throw Error("Invalid data: " + JSON.stringify(dto));
        }

        try {
            const updated = await this.service.update(id, dto);
            if (!updated) {
                throw new Error ("Enclosure not found to update!");

            }
            return {
                message: "Updated enclosure successfully",
                data: updated,

                // In ra them ngay update
                updateAt: new Date(),
            };

        } catch (error: any){
            throw new Error ("Error updating enclosure: " + error.message);
        }
    }


    // API DELETE
    @Delete("{id}")
    @Security("bearerAuth", [Role.Manager])
    @SuccessResponse(200, "Enclosure deteted")
    public async DeleteEnclosure(@Path() id: string): Promise <{ message: string }> {
        try {
            const deleted = await this.service.delete(id);

            if (!deleted) {
                throw new Error ("Enclosure not found to delete!");
            }

            return {message: "Delete enclosure successfully"};
        } catch (error: any){
            throw new Error ("Error deleting enclosure: " + error.message);
        }
    }
}

export default EnclosureController;