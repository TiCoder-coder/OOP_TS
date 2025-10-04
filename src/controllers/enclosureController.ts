import { Router, Request, Response} from "express";                                          // Router: dung de dinh nghia duong dan cho ung dung, Request: yeu cau http, Response: dai hien cho phan hoi
import { plainToInstance } from "class-transformer";                                        // dung de chuyen mot object thong thuong trong DTO thanh instance
import  {validate} from "class-validator";                                                 // dung de kiem tra tinh hop le cua du lieu trong DTO
import {CreateEnclosureDto} from "../dtos/enclosure/createEnclosureDto";
import {UpdateEnclosureDto} from "../dtos/enclosure/updateEnclosureDto";
import {EnclosureService} from "../services/enclosureService";
import { authMiddleware } from "../middleware/auth";
import { Role } from "../enums/enums";

const router = Router();                                                                 // Dung de su dung GET, POST, ... de call API
const service = new EnclosureService();                                                 // Dung de su dung INSERT, SELECT, ... de call SQL


// ---------------------------------------- CAC CRUD SE KET HOP VOI authMiddleware DE KIEM TRA TOKEN VA TOLE CO DUNG KHONG  ----------------------------------------



//CREATE NEW ENCLOSURE: DUNG DE GOI PHUONG THUC POST -> TAO RA MOT ENCLOSURE MOI (CHI CO MANAGER MOI DUOC TAO)==================================================================================================================================================================================================================

router.post("/", authMiddleware([Role.Manager]), async (req: Request, res: Response) => {           
    
    // Kiem tra object rong va khong ton tai// post tai duong dan goc 
    if (!req.body || Object.keys(req.body).length === 0) {
        return res.status(400).json({ errors: "Request body is empty or missing!" });
    }
    console.log("Received body: ", req.body);

    const dto = plainToInstance(CreateEnclosureDto, req.body);                           // chuyen doi du lieu json (createEnclosureDto) thanh instance
    const errors = await validate(dto); 
                                                   // kiem tra tinh hop le cua dto
    if (errors.length > 0) {
        return res.status(400).json({errors: "Invalid data", details: errors});      // in ra loi 400 (Bad Request) -- du lieu bi sai
    }

    try {

        const enclosure = await service.create(dto);
        res.status(201).json(enclosure);                                        // gui trang thai 201 (Created) va du lieu json
    } catch (error: any){

        console.log("Error creating enclosures: ", error.message);
        res.status(500).json({errors: error.message});                       // tra ve loi 500 (Internal Server Error) cung thong diep loi error message
        return;
    }
});

//GET ENCLOSURE: DUNG DE GOI PHUONG THUC GET -> LAY THONG TIN CUA ENCLOSURE  =====================================================================================================================================================================================================================

router.get("/", async (req: Request, res: Response) => {                                               // get tai duong dan goc theo id
    
    try {
        
        const enclosures = await service.review();
        res.status(200).json(enclosures);                                                          // gui du lieu len voi kieu json
    } catch (error: any){
        
        console.log("Error getting enclosures: ", error.message);
        res.status(500).json({errors: error.message});                                         // tra ve loi 500 (Internal Server Error) cung thong diep loi error message
        return;
    }
});


// UPDATE ENCLOSURE: DUNG DE GOI PHUONG THUC UPDATE -> UPDATE MOT ENCLOSURE ( CHI CO MANAGER MOI DUOC UPDATE) ========================================================================================================================================================================================================================

router.put("/:id", authMiddleware([Role.Manager]), async (req: Request, res: Response) => {                   //put tai duong dan goc theo id
    
    const dto = plainToInstance(UpdateEnclosureDto, req.body);                                              // chuyen doi du lieu json (UpdateEnclosureDto) thanh instance
    const errors = await validate(dto);
    
    if (errors.length > 0){
        return res.status(400).json({error: "Invalid data", details: errors});                          // in ra loi 400 (Bad Request) -- du lieu bi sai
    }
    
    try {

        const updateEnclosure = await service.update(req.params.id, dto);

        // Kiem tra update co thanh cong khong. Neu thanh cong thi in ra du lieu json  >< Thong bao loi
        if (!updateEnclosure){
            return res.status(404).json({error: "Enclosure not found!"});                        // in ra loi 404 (Not found) neu khong co du lieu
        }

        res.json(updateEnclosure);
    }catch (error: any){

        console.log("Error update enclosures: ", error.message);
        res.status(500).json({error: error.message});                                      // tra ve loi 500 (Internal Server Error) cung thong diep loi error message
        return;
    }
})

// DELETE ENCLOSURE: DUNG DE GOI PHUONG THUC DELETE ->  XOA MOT ENCLOSURE (CHI CO MANAGER MOI DUOC XOA )========================================================================================================================================================================================================================

router.delete("/:id", authMiddleware([Role.Manager]), async(req: Request, res: Response) => {

    try{

        const deleted = await service.delete(req.params.id);
        
        // Kiem tra coa xoa thanh cong khong 
        if (!deleted){
            return res.status(404).json({error: "Not found!"});
        }
        res.json({message: "Deleted successfully!"});
    } catch (error: any){
        console.log("Error delete enclosures: ", error.message);
        res.status(500).json({errors: error.message});
        return;
    }
})

export default router;