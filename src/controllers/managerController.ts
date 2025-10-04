import { Router, Request, Response} from "express";
import { plainToInstance } from "class-transformer";
import { validate } from "class-validator";
import { CreateManagerDto } from "../dtos/manager/createManagerDto";
import { updateManagerDto} from "../dtos/manager/updateManagerDto";
import { ManagerService } from "../services/managerService";
import { authMiddleware } from "../middleware/auth";
import { Role } from "../enums/enums";

const router = Router();
const service = new ManagerService();


// ---------------------------------------- CAC CRUD SE KET HOP VOI authMiddleware DE KIEM TRA TOKEN VA TOLE CO DUNG KHONG  ----------------------------------------


// CREATE NEW MANAGER: DUNG DE GOI PHUONG THUC POST ->  TAO RA MOT MANAGER (CHI CO MANAGER MOI DUOC TAO)=================================================================================================================================================================

router.post("/", authMiddleware([Role.Manager]), async (req: Request, res: Response) => {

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

        const manager = await service.create(dto);

        res.status(201).json(manager);
    } catch (error: any) {

        console.log("Error creating manager: ", error.message);
        res.status(500).json({ errors: error.message });
        return;
    }
    return dto;
});

// GET MANAGER: DUNG DE GOI PHUONG THUC GET ->  LAY THONG TIN CUA MANAGER=====================================================================================================================================================================

router.get("/", async (req: Request, res: Response) => {
    try {

        const managers = await service.review();
        res.status(200).json(managers);
    } catch (error: any) {

        console.log("Error getting manager: ", error.message);
        res.status(500).json({ errors: error.message });
        return;
    }
});

// UPDATE MANAGER: DUNG DE GOI PHUONG THUC PUT ->  UPDATE THONG TIN CUA MANAGER (CHI CO MANAGER MOI DUOC UPDATE)======================================================================================================================================================================

router.put("/:id", authMiddleware([Role.Manager]), async (req: Request, res: Response) => {
    const dto = plainToInstance(updateManagerDto, req.body);
    const errors = await validate(dto);

    if (errors.length > 0) {
        return res.status(400).json({ errors: "Invalid data", details: errors });
    }

    try {

        // Update manager
        const updateManager = await service.update(req.params.id, dto);

        // Kiem tra update manager co thanh cong khong
        if (!updateManager) {
            return res.status(404).json({ error: "Manager not found!" });
        }
        res.json(updateManager);
    } catch (error: any) {

        console.log("Error updating manager: ", error.message);
        res.status(500).json({ errors: error.message });
        return;
    }
});

// DELETE MANAGER: DUNG DE GOI PHUONG THUC DELETE ->  XOA MANAGER (CHI CO MANAGER MOI DUOC XOA) ====================================================================================================================================================================

router.delete("/:id", authMiddleware([Role.Manager]), async (req: Request, res: Response) => {
    try {
        // Delete manager
        const deleted = await service.delete(req.params.id);

        // Kiem tra delete co thanh cong khong
        if (!deleted) {
            return res.status(404).json({ error: "Manager not found!" });
        }

        res.json({ message: "Deleted successfully!" });
    } catch (error: any) {

        console.log("Error deleting manager: ", error.message);

        res.status(500).json({ errors: error.message });
        return;
    }
});

export default router;