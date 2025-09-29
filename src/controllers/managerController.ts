import { Router, Request, Response} from "express";
import { plainToInstance } from "class-transformer";
import { validate } from "class-validator";
import { CreateManagerDto } from "../dtos/manager/createManagerDto";
import { updateManagerDto} from "../dtos/manager/updateManagerDto";
import { ManagerService } from "../services/managerService";
import { CreateStaffDto } from "../dtos/staff/createStaffDto";

const router = Router();
const service = new ManagerService();

// CREATE NEW MANAGER: DUNG DE GOI PHUONG THUC POST ->  TAO RA MOT MANAGER (CHI CO MANAGER MOI DUOC TAO)=================================================================================================================================================================

router.post("/", async (req: Request, res: Response) => {

    if (!req.body || Object.keys(req.body).length === 0) {
        return res.status(400).json({ errors: "Request body is empty or missing" });
    }
    console.log("Received body: ", req.body);

    const dto = plainToInstance(CreateManagerDto, req.body);
    const errors = await validate(dto);

    if (errors.length > 0) {
        return res.status(400).json({ errors: "Invalid data", details: errors });
    }

    try {

        const role = req.query.role as string;
        if (role != "Manager"){
            return res.status(403).json({error: `Only manager can create manager!`});
        }
        
        const manager = service.create(dto, role);

        res.status(201).json(manager);
    } catch (error: any) {

        console.log("Error creating manager: ", error.message);
        res.status(500).json({ errors: error.message });
    }
    return dto;
});

// GET MANAGER: DUNG DE GOI PHUONG THUC GET ->  LAY THONG TIN CUA MANAGER=====================================================================================================================================================================

router.get("/", async (req: Request, res: Response) => {
    try {

        const managers = service.review();
        res.status(200).json(managers);
    } catch (error: any) {

        console.log("Error getting manager: ", error.message);
        res.status(500).json({ errors: error.message });
    }
});

// UPDATE MANAGER: DUNG DE GOI PHUONG THUC PUT ->  UPDATE THONG TIN CUA MANAGER (CHI CO MANAGER MOI DUOC UPDATE)======================================================================================================================================================================

router.put("/:id", async (req: Request, res: Response) => {
    const dto = plainToInstance(updateManagerDto, req.body);
    const errors = await validate(dto);

    if (errors.length > 0) {
        return res.status(400).json({ errors: "Invalid data", details: errors });
    }

    try {

        const role = req.query.role as string;
        if (role != "Manager"){
            return res.status(403).json({error: `Only manager can update manager!`});
        }

        // Update manager
        const updateManager = service.update(req.params.id, dto, role);

        // Kiem tra update manager co thanh cong khong
        if (!updateManager) {
            return res.status(404).json({ error: "Manager not found!" });
        }
        res.json(updateManager);
    } catch (error: any) {

        console.log("Error updating manager: ", error.message);
        res.status(500).json({ errors: error.message });
    }
});

// DELETE MANAGER: DUNG DE GOI PHUONG THUC DELETE ->  XOA MANAGER (CHI CO MANAGER MOI DUOC XOA) ====================================================================================================================================================================

router.delete("/:id", async (req: Request, res: Response) => {
    try {

        const role = req.query.role as string;
        if (role != "Manager"){
            return res.status(403).json({error: `Only manager can delete manager!`});
        }

        // Delete manager
        const deleted = service.delete(req.params.id, role);

        // Kiem tra delete co thanh cong khong
        if (!deleted) {
            return res.status(404).json({ error: "Manager not found!" });
        }

        res.json({ message: "Deleted successfully!" });
    } catch (error: any) {

        console.log("Error deleting manager: ", error.message);

        res.status(500).json({ errors: error.message });
    }
});

// ADD STAFF: DUNG DE GOI PHUONG THUC POST ->  TAO THEM MOT NHAN VIEN MOI VAO (CHI CO MANAGER MOI DUOC THEM)  =========================================================================================================================================================================
// Dung de dinh nghia lai phuong thuc chi co manager su dung

router.post("/addStaff/:managerId", async (req: Request, res: Response) => {

    const staffData = plainToInstance(CreateStaffDto, req.body);
    const errors = await validate(staffData);

    if (errors.length > 0) {
        return res.status(400).json({ errors: "Invalid staff data", details: errors });
    }

    try {
        const role = req.query.role as string;
        if (role != "Manager"){
            return res.status(403).json({error: `Only manager can add staff!`});
        }

        // Add staff
        const staff = await service.addStaff(staffData, role)
        res.status(201).json(staff);
    } catch (error: any) {
        console.log("Error manager adding staff: ", error.message);

        res.status(500).json({ errors: error.message });
    }
});

// DELETE STAFF: DUNG DE GOI PHUONG THUC DELETE -> XOA THONG TIN CUA MOT STAFF (CHI CO MANAGER MOI DUOC XOA) =====================================================================================================================================================================
// Dung de dinh nghia lai phuong thuc chi co manager su dung

router.delete("/deleteStaff/:managerId/:idStaffToDel", async (req: Request, res: Response) => {
    try {

        const role = req.query.role as string;
        if (role != "Manager"){
            return res.status(403).json({error: `Only manager can delete food!`});
        }

        // Delete staff
        const result = service.deleteStaff(req.params.idStaffToDel, role);

        // Kiem tra delete co thanh cong khong
        if (!result){
            res.status(404).json({errors: "Staff not found!"});
        }
        res.json(result);
    } catch (error: any) {

        console.log("Error manager deleting staff: ", error.message);

        res.status(500).json({ errors: error.message });
    }
});

// ADD ENCLOSURE: DUNG DE GOI PHUONG THUC POST -> THEM MOT ENCLOSURE MOI VAO (CHI CO MANAGER MOI DUOC THEM)=====================================================================================================================================================================
// Dung de dinh nghia lai phuong thuc chi co manager su dung

router.post("/addEnclosure/:managerId", async (req: Request, res: Response) => {
    const enclosureData = req.body;
    try {

        const role = req.query.role as string;
        if (role != "Manager"){
            return res.status(403).json({error: `Only manager can delete food!`});
        }

        // Add enclosure
        const enclosure = service.addEnclosure(enclosureData, role);
        res.status(201).json(enclosure);
    } catch (error: any) {

        console.log("Error manager adding enclosure: ", error.message);

        res.status(500).json({ errors: error.message });
    }
});

// DELETE ENCLOSURE: DUNG DE GOI PHUONG THUC DELETE -> XOA MOT ENCLOSURE (CHI CO MANAGER MOI DUOC XOA) ==================================================================================================================================================================
// Dung de dinh nghia lai phuong thuc chi co manager su dung

router.delete("/deleteEnclosure/:managerId/:idToRemove", async (req: Request, res: Response) => {
    try {

        const role = req.query.role as string;
        if (role != "Manager"){
            return res.status(403).json({error: `Only manager can delete food!`});
        }

        // Delete enclosure
        const result = service.deleteEnclosure(req.params.idToRemove, role);

        // Kiem tra delete thanh cong khong
        if (!result){
            res.status(404).json({errors: "Enclosure not found!"});
        }
        res.json(result);
    } catch (error: any) {
        console.log("Error manager deleting enclosure: ", error.message);

        res.status(500).json({ errors: error.message });
    }
});

// ADD ANIMAL: DUNG DE GOI PHUONG THUC POST -> ADD ANIMAL (CHI CO MANAGER MOI DUOC ADD) =======================================================================================================================================================================
// Dung de dinh nghia lai phuong thuc chi co manager su dung

router.post("/addAnimal/:managerId", async (req: Request, res: Response) => {
    const animalData = req.body;
    try {

        const role = req.query.role as string;
        if (role != "Manager"){
            return res.status(403).json({error: `Only manager can delete food!`});
        }
        
        // Add animal
        const result = service.addAnimal(animalData, role);
        res.status(201).json(result);
    } catch (error: any) {

        console.log("Error manager adding animal: ", error.message);

        res.status(500).json({ errors: error.message });
    }
});

// DELETE ANIMAL: DUNG DE GOI PHUONG THUC DELETE -> XOA MOT ANIMAL (CHI CO MANAGER MOI DUOC XOA) ====================================================================================================================================================================
// Dung de dinh nghia lai phuong thuc chi co manager su dung

router.delete("/deleteAnimal/:managerId/:idToDel", async (req: Request, res: Response) => {
    try {

        const role = req.query.role as string;
        if (role != "Manager"){
            return res.status(403).json({error: `Only manager can delete food!`});
        }
        
        // Delete animal
        const result = service.deleteAnimal(req.params.idToDel, role);

        // Kiem tra delete thanh cong khong
        if (!result){
            res.status(404).json({errors: "Animal not found!"});
        }
        res.json(result);
    } catch (error: any) {

        console.log("Error manager deleting animal: ", error.message);

        res.status(500).json({ errors: error.message });
    }
});

// ADD FOOD: DUNG DE GOI PHUONG THUC POST ->  THEM FOOD (CHI CO MANAGER MOI DUOC THEM) =========================================================================================================================================================================
// Dung de dinh nghia lai phuong thuc chi co manager su dung

router.post("/addFood/:managerId", async (req: Request, res: Response) => {

    const foodData = req.body;
    try {

        const role = req.query.role as string;
        if (role != "Manager"){
            return res.status(403).json({error: `Only manager can delete food!`});
        }

        // Add Food
        const result = service.addFood(foodData, "Manager");

        res.status(201).json(result);
    } catch (error: any) {

        console.log("Error manager adding food: ", error.message);
        res.status(500).json({ errors: error.message });
    }
});

// DELETE FOOD: DUNG DE GOI PHUONG THUC DELETE ->  XOA FOOD (CHI CO MANAGER MOI DUOC XOA) ========================================================================================================================================================================
// Dung de dinh nghia lai phuong thuc chi co manager su dung

router.delete("/deleteFood/:managerId/:idToDel", async (req: Request, res: Response) => {
    try {

        const role = req.query.role as string;
        if (role != "Manager"){
            return res.status(403).json({error: `Only manager can delete food!`});
        }
        
        // Xoa food
        const result = service.deleteFood(req.params.idToDel, role);

        // Kiem tra xoa thanh cong khong
        if (!result){
            res.status(404).json({errors: "Food not found!"});
        }
        res.json(result);
    } catch (error: any) {

        console.log("Error manager deleting food: ", error.message);

        res.status(500).json({ errors: error.message });
    }
});

// DELETE FEED RECORD: DUNG DE GOI PHUONG THUC DELETE ->  XOA MOT FEED RECORD (CHI CO MANAGER MOI DUOC XOA)===============================================================================================================================================================
// Dung de dinh nghia lai phuong thuc chi co manager su dung

router.delete("/deleteFeedRecord/:managerId/:idToDelRecord", async (req: Request, res: Response) => {
    try {

        const role = req.query.role as string;
        if (role != "Manager"){
            return res.status(403).json({error: `Only manager can delete food!`});
        }

        // Xoa feedRecord
        const result = service.deleteFeedRecord(req.params.idToDelRecord, role);

        // Kiem tra xoa thanh cong khong
        if (!result){
            res.status(404).json({errors: "FeedRecord not found!"});
        }
        res.json(result);
    } catch (error: any) {

        console.log("Error manager deleting feedRecord: ", error.message);

        res.status(500).json({ errors: error.message });
    }
});

export default router;