import { Router, Request, Response} from "express";                                     // Router: dung de dinh nghia duong dan cho ung dung, Request: yeu cau http, Response: dai hien cho phan hoi
import { plainToInstance } from "class-transformer";                                   // dung de chuyen mot object thong thuong trong DTO thanh instance
import  {validate} from "class-validator";                                            // dung de kiem tra tinh hop le cua du lieu trong DTO
import {CreateStaffDto} from "../dtos/staff/createStaffDto";
import {UpdateStaffDto} from "../dtos/staff/updateStaffDto";
import {StaffService} from "../services/staffService";
import { CreateFeedRecordDto } from "../dtos/feedRecord/createFeedRecordDto";


const router = Router();                                                                // dung de dinh nghia cac endpoint cho CRUD trong Animal
const service = new StaffService();

//CREATE NEW STAFF: DUNG DE GOI PHUONG THUC POST ->  TAO RA MOT STAFF (CHI CO MANAGER MOI DUOC TAO) ==================================================================================================================================================================================================================

router.post("/", async (req: Request, res: Response) => {                                 // post tai duong dan goc 
    
    if (!req.body || Object.keys(req.body).length === 0) {
        return res.status(400).json({ errors: "Request body is empty or missing" });
    }
    console.log("Received body: ", req.body);

    const dto = plainToInstance(CreateStaffDto, req.body);                               // chuyen doi du lieu json (createStaffDto) thanh instance
    const errors = await validate(dto);                                                 // kiem tra tinh hop le cua dto
    
    if (errors.length > 0) {
        return res.status(400).json({errors: "Invalid data", details: errors});       // in ra loi 400 (Bad Request) -- du lieu bi sai
    }

    try {

        const role = req.query.role as string;
        if (role != "Manager"){
            return res.status(403).json({error: `Only manager can create staff!`});
        }

        const staff = service.create(dto, role);               // goi phuong thuc create tu StaffService va truyen cho no dto, role
        res.status(201).json(staff);                                              // gui trang thai 201 (Created) va du lieu json
    } catch (error: any){
        console.log("Error creating staff: ", error.message);

        res.status(500).json({errors: error.message});                          // tra ve loi 500 (Internal Server Error) cung thong diep loi error message
    }
    return dto;
});

//GET STAFF: DUNG DE GOI PHUONG THUC GET ->  LAY THONG TIN STAFF =====================================================================================================================================================================================================================

router.get("/", (req: Request, res: Response) => {                                  // get tai duong dan goc theo id
    try {

        const staff = service.review();
        res.status(200).json(staff);                                                          // gui du lieu len voi kieu json
    } catch (error: any){

        console.log("Error getting staff: ", error.message);
        res.status(500).json({errors: error.message});                          // tra ve loi 500 (Internal Server Error) cung thong diep loi error message
    }
});


// UPDATE STAFF: DUNG DE GOI PHUONG THUC PUT ->  UPDATE THONG TIN STAFF (CHI CO MANAGER MOI DUOC UPDATE)========================================================================================================================================================================================================================

router.put("/:id", async (req: Request, res: Response) => {       
                                 //put tai duong dan goc theo id
    const dto = plainToInstance(UpdateStaffDto, req.body);                                    // chuyen doi du lieu json (UpdateStaffDto) thanh instance
    const errors = await validate(dto);

    if (errors.length > 0){
        return res.status(400).json({error: "Invalid data", details: errors});              // in ra loi 400 (Bad Request) -- du lieu bi sai
    }

    try {

        const role = req.query.role as string;
        if (role != "Manager"){
            return res.status(403).json({error: `Only manager can update staff!`});
        }

        // Update staff
        const updateStaff = service.update(req.params.id, dto, role); // goi phuong thuc update tu StaffService va truyen cho no dto, role
        
        // Kiem tra update staff thanh cong khong
        if (!updateStaff){
            return res.status(404).json({error: "Staff not found!"});                    // in ra loi 404 (Not found) neu khong co du lieu
        }

        res.json(updateStaff);
    }catch (error: any){

        console.log("Error updating staff: ", error.message);
        res.status(500).json({error: error.message});                                 // tra ve loi 500 (Internal Server Error) cung thong diep loi error message
    }
})

// DELETE STAFF: DUNG DE GOI PHUONG THUC DELETE ->  XOA THONG TIN STAFF (CHI CO MANAGER MOI DUOC XOA) ========================================================================================================================================================================================================================

router.delete("/:id", (req: Request, res: Response) => {
    try{

        const role = req.query.role as string;
        if (role != "Manager"){
            return res.status(403).json({error: `Only manager can delete staff!`});
        }

        // Delete staff
        const deleted = service.delete(req.params.id, req.query.role as string);

        // Kiem tra xem delete staff co thanh cong khong
        if (!deleted){
            return res.status(404).json({error: "Not found"});
        }

        res.json({message: "Deleted successfully!"});
    } catch (error: any){

        console.log("Error deleting staff: ", error.message);
        res.status(500).json({errors: error.message});
    }
})

// CREATE FEED ANIMAL: DUNG DE GOI PHUONG THUC POST ->  KIEM TRA XEM CAC THONG TIN LUC CHO ANIMAL AN ========================================================================================================================================================================================================================
// Dung de dinh nghia lai phuong thuc cho manager va staff moi duoc su dung

router.post('/feedAnimal/:staffId', async (req: Request, res: Response) => {

    const {animalId, foodId, quantity} = req.body;

    try{
        // Cho animal an
        const result = service.feedAnimal(req.params.staffId, animalId, foodId, quantity);

        // Kiem tra thong tin
        if (!result){
            res.status(400).json({error: "Invalid, Can not feed animal!"});
        } else {
            res.json({message: "Animal feed successfully!"});
            
        }
    } catch (error: any){
        console.log("Error, staff can not feed animal: ", error.message);
        res.status(500).json({errors: error.message});
    }
})

// CREATE FEED RECORD: DUNG DE GOI PHUONG THUC POST ->  TAO RA FEEDRECORD -- BAO CAO CHO AN ========================================================================================================================================================================================================================
// Dung de dinh nghia lai phuong thuc cho manager va staff moi duoc su dung

router.post("/feedRecord/:staffId", async (req: Request, res: Response) => {

    const dto = plainToInstance(CreateFeedRecordDto, req.body);
    const dtoData = req.body;
    const errors = await validate(dto);

    if (errors.length > 0){
        res.status(400).json({errors: "Invalid data", details: errors});
    }

    try {
        
        const feedRecord = service.createFeedRecord(req.params.staffId, dtoData);
        res.status(201).json(feedRecord);
    } catch (error: any){

        console.log("Error staff creating feedRecord: ", error.message);
        res.status(500).json({errors: error.message});
    }
})

// GET ENCLOSURE: DUNG DE GOI PHUONG THUC GET ->  LAY THONG TIN CUA ENLOSURE ========================================================================================================================================================================================================================
// Dung de dinh nghia lai phuong thuc cho manager va staff moi duoc su dung

router.get("/searchEnclosure/:staffId/:idToSearch", async(req: Request, res: Response) => {
    try{

        const enclosure = service.searchInfoEnclosure(req.params.staffId, req.params.idToSearch);
        if (enclosure){
            res.json(enclosure);
        } else{
            res.status(404).json({errors: "No search have enclosure!"});
        }

    } catch (error: any){

        console.log("Error staff getting enclosure: ", error.message);
        res.status(500).json({errors: error.message});
    }
})

// GET ANIMAL: DUNG DE GOI PHUONG THUC GET ->  LAY THONG TIN CUA ANIMAL ========================================================================================================================================================================================================================
// Dung de dinh nghia lai phuong thuc cho manager va staff moi duoc su dung

router.get("/searchAnimal/:idStaff/:idAnimal", async (req: Request, res: Response) => {
    try {

        const animal = service.searchInfoAnimal(req.params.idStaff, req.params.idAnimal);
        if (animal){
            res.json(animal);
        } else {
            res.status(404).json({errors: "No seach have animal"});
        }

    } catch (error: any){

        console.log("Error staff getting animal: ", error.message);
        res.status(500).json({errors: error.message});
    }
})

// GET FOOD: DUNG DE LAY THONG TIN CUA FOOD ========================================================================================================================================================================================================================
// Dung de dinh nghia lai phuong thuc cho manager va staff moi duoc su dung

router.get("/searchFood/:idStaff/:idFood", async (req: Request, res: Response) => {
    try {

        const food = service.searchFood(req.params.idStaff, req.params.idFood);
        if (food){
            res.json(food)
        }

        res.status(404).json({errors: "No search have food!"});
    } catch (error: any){

        console.log("Error staff getting food: ", error.message);
        res.status(500).json({errors: error.message});
    }
})

// GET FEED RECORD: DUNG DE LAY THONG TIN CUA FEEDRECORD ========================================================================================================================================================================================================================
// Dung de dinh nghia lai phuong thuc cho manager va staff moi duoc su dung

router.get("searchFeedRecord/:idStaff/:idFeedRecord", async (req: Request, res: Response) => {
    try {

        const feedRecord = service.searchFeedRecord(req.params.idStaff, req.params.idFeedRecord);
        if (feedRecord){
            res.json(feedRecord);
        }

        res.status(404).json({error: "No search have feedRecord"});
    } catch (error: any){
        
        console.log("Error staff getting feedRecord: ", error.message);
        res.status(500).json({errors: error.message});
    }
})


export default router;