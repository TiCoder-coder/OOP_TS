import { Router, Request, Response} from "express";                                     // Router: dung de dinh nghia duong dan cho ung dung, Request: yeu cau http, Response: dai hien cho phan hoi
import { plainToInstance } from "class-transformer";                                    // dung de chuyen mot object thong thuong trong DTO thanh instance
import  {validate} from "class-validator";                                              // dung de kiem tra tinh hop le cua du lieu trong DTO
import {CreateFeedRecordDto} from "../dtos/feedRecord/createFeedRecordDto";
import {UpdateFeedRecordDto} from "../dtos/feedRecord/updateFeedRecordDto";
import {FeedRecordService} from "../services/feedRecordService";

const router = Router();                                                                // dung de dinh nghia cac endpoint cho CRUD trong Animal
const service = new FeedRecordService();

//CREATE NEW FEEDRECORD: DUNG DE GOI PHUONG THUC POST -> TAO RA FEEDRECORD - BAO CAO CHO AN ==================================================================================================================================================================================================================

router.post("/", async (req: Request, res: Response) => {                                 // post tai duong dan goc 
    
    if (!req.body || Object.keys(req.body).length === 0) {
        return res.status(400).json({ errors: "Request body is empty or missing!" });
    }
    console.log("Received body: ", req.body);

    const dto = plainToInstance(CreateFeedRecordDto, req.body);                          // chuyen doi du lieu json (createFeedRecordDto) thanh instance
    const errors = await validate(dto); 
                                                    // kiem tra tinh hop le cua dto
    if (errors.length > 0) {
        return res.status(400).json({errors: "Invalid data", details: errors});       // in ra loi 400 (Bad Request) -- du lieu bi sai
    }

    try {

        const feedRecord = service.create(dto);                                          // goi phuong thuc create tu feedRecordService va truyen cho no dto, role
        res.status(201).json(feedRecord);                                               // gui trang thai 201 (Created) va du lieu json
    } catch (error: any){

        console.log("Erorr creating feedRecord: ", error.message);
        res.status(500).json({errors: error.message});                                // tra ve loi 500 (Internal Server Error) cung thong diep loi error message
    }
});

//GET FEEDRECORD: DUNG DE GOI PHUONG THUC GET -> LAY THONG TIN CUA FEEDRECORD =====================================================================================================================================================================================================================

router.get("/", async (req: Request, res: Response) => {                                       // get tai duong dan goc theo id
    try {

        // Lay thong tin cua feedRecord
        const feedRecord = service.review();
        res.status(200).json(feedRecord);                                                          // gui du lieu len voi kieu json
    } catch (error: any){

        console.log("Error getting feedRecord: ", error.message);
        res.status(500).json({errors: error.message});                               // tra ve loi 500 (Internal Server Error) cung thong diep loi error message
    }
});


// UPDATE FEEDRECOR: DUNG DE GOI PHUONG THUC UPDATE -> UPDATE THONG TIN CUA FEEDRECORD (CHI CO MANAGER MOI DUOC UPDATE) ========================================================================================================================================================================================================================

router.put("/:id", async (req: Request, res: Response) => {                                           //put tai duong dan goc theo id
    
    const dto = plainToInstance(UpdateFeedRecordDto, req.body);                                      // chuyen doi du lieu json (UpdateFeedReocrdDto) thanh instance
    const errors = await validate(dto);

    if (errors.length > 0){
        return res.status(400).json({error: "Invalid data", details: errors});                    // in ra loi 400 (Bad Request) -- du lieu bi sai
    }

    try {

        // Chi co manager moi duoc them animal vao so thu 
        const role = req.query.role as string;
        if (role != "Manager"){
            return res.status(403).json({error: `Only manager can update feedRecord!`});
        }

        // update thong tin
        const updateFeedRecord = service.update(req.params.id, dto, role); // goi phuong thuc update tu FeedRecordService va truyen cho no dto, role
        
        // Kiem tra update co thanh cong hay khong
        if (!updateFeedRecord){
            return res.status(404).json({error: "FeedRecord not found!"});                   // in ra loi 404 (Not found) neu khong co du lieu
        }

        res.json(updateFeedRecord);
    }catch (error: any){

        console.log("Error updating feedRecord: ", error.message)
        res.status(500).json({error: error.message});                                    // tra ve loi 500 (Internal Server Error) cung thong diep loi error message
    }
})

// DELETE FEEDRECORD: DUNG DE GOI PHUONG THUC DELETE ->  XOA MOT BAO CAO (CHI CO MANAGER MOI DUOC XOA) ========================================================================================================================================================================================================================

router.delete("/:id", async (req: Request, res: Response) => {
    
    // Chi co manager moi duoc xoa bao cao
    try{
        const role = req.query.role as string;
        if (role != "Manager"){
            return res.status(403).json({error: `Only manager can delete feedRecord!`});
        }

        // Delete feedRecord
        const deleted = service.delete(req.params.id, role);

        // Kiem tra delete co thanh cong hay khong
        if (!deleted){
            return res.status(404).json({error: "Not found!"});
        }

        res.json({message: "Deleted successfully!"});
    } catch (error: any){

        console.log("Error deleting feedRecord: ", error.message);
        res.status(500).json({errors: error.message});
    }
})

export default router;