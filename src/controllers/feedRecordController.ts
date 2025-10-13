import {validate} from "class-validator";                                              // dung de kiem tra tinh hop le cua du lieu trong DTO
import {CreateFeedRecordDto} from "../dtos/feedRecord/createFeedRecordDto";
import {UpdateFeedRecordDto} from "../dtos/feedRecord/updateFeedRecordDto";
import {FeedRecordService} from "../services/feedRecordService";
import {Controller, Tags, Post, Get, Put, Delete, Path, Body, SuccessResponse, Route, Security} from "tsoa"
// Controller: dinh nghia mot lop la controller, Route: nhom cac duong dan thanh duong dan chinh, Tag: nhom cac API trong swagger
//  Path: lay tham so URL, Body: lay du lieu body
import { Role } from "../enums/enums";
import { plainToInstance } from "class-transformer";

@Route("api/v1/feed_records")                                                               // Tat ca cac route deu bat dau bang ap1/v1/feed_records
@Tags("FeedRecords")                                                                       // Nhom cac API lai nam trong tab FeedRecords
export class FeedRecordsController extends Controller {                                   // Ke thua tu Controller de co the su dung decorator (tu dong lien ket route -> controller -> swagger.json)
    private service = new FeedRecordService();                                           // Tao mot instance rieng cho class nay de su dung CRUD cua EnclosureSerive


    // API POST
    @Post()
    @Security("bearerAuth", [Role.Staff, Role.Manager])                                                                        // XAC THUC TOKEN - staff hay manager deu duoc tao
    @SuccessResponse(201, "FeedRecord created")                                                                               // In ra trang thai dang xu li
    public async CreateFeedRecord(@Body() body: any) {

        const dto = plainToInstance(CreateFeedRecordDto, body);
        // Kiem tra type data cua dto
        const errors = await validate(dto);

        if (errors.length > 0){
            throw new Error ("Invalid data to create feed_record" + JSON.stringify(errors))
        }
        try {

            // Goi ham create de chen du lieu vao database
            const feedRecord = await this.service.create(dto)

            // Neu post thanh cong thi tra ve thong diep kem theo ngay khoi tao va ngay update
            return {
                message: "Create feedRecord successfully",
                data: feedRecord,

                // In ra them ngay tao va ngay update
                feedAt: new Date()
            }
        } catch (error: any){
            throw new Error ("Error creating feedRecord: " + error.message) ;
        }
    }

    // API GET
    @Get()
    @Security("bearerAuth", [])
    @SuccessResponse(200, "FeedRecord retrieved")
    public async GetFeedRecord(): Promise <any> {
        try {
            const animals = await this.service.review();

            // Duyet qua tung feedRecord va tra ve thong tin
            return animals.map(e => ({
                ...e,
            }))
        } catch (error: any){
            throw new Error ("Error getting feedRecord: " + error.message)
        }
    }

    // API PUT
    @Put("{id}")
    @Security("bearerAuth", [Role.Manager])
    @SuccessResponse(200, "FeedRecord updated")
    public async PutFeedRecord(@Path() id: string, @Body() body: any) {

        const dto = plainToInstance(UpdateFeedRecordDto, body);

        const errors = await validate(dto);

        if (errors.length > 0){
            throw new Error ("Invalid data to updating FeedRecord" + JSON.stringify(dto));
        }

        try {
            const updated = await this.service.update(id, dto);
            if (!updated){
                throw new Error ("FeedRecord not found to update!");
            }

            return {
                message: "Updated feedRecord successfully",
                data: updated,

                // In ra them ngay update
                updateAt: new Date()
            }
        } catch (error: any){
            throw new Error("Error updating feedRecord: " + error.message);
        }
    } 

    // API DELETE
    @Delete("{id}")
    @Security("bearerAuth", [Role.Manager])
    @SuccessResponse(200, "FeedRecord deleted")
    public async DeleteFeedRecord(@Path() id: string): Promise <{message: string}>{
        try {
            const deleted = await this.service.delete(id)
            if (!deleted){
                throw new Error ("FeedRecord not found to delete!")
            }
            return {message: "Delete feedRecord sucessfully"}
        } catch (error: any){
            throw new Error("Error deleting feedRecord: " + error.message)
        }
    }
}

export default FeedRecordsController;