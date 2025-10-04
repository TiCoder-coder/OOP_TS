import {Router, Request, Response} from "express"
import { CreateFoodDto } from "../dtos/food/createFoodDto"
import { UpdateFoodDto } from "../dtos/food/updateFoodDto"
import {validate} from "class-validator"
import { FoodService } from "../services/foodService"
import { plainToInstance } from "class-transformer"
import { authMiddleware } from "../middleware/auth"
import { Role } from "../enums/enums"

const router = Router();
const service = new FoodService();


// ---------------------------------------- CAC CRUD SE KET HOP VOI authMiddleware DE KIEM TRA TOKEN VA TOLE CO DUNG KHONG  ----------------------------------------


// CREATE FOOD: DUNG DE GOI PHUONG THUC POST -> TAO RA FOOD (CHI CO MANAGER MOI DUOC TAO) ======================================================================================================================================================

router.post("/", authMiddleware([Role.Manager]), async (req: Request, res: Response) => { 

    if (!req.body || Object.keys(req.body).length === 0) {
        return res.status(400).json({ errors: "Request body is empty or missing!" });
    }
    console.log("Received body: ", req.body);

    const dto = plainToInstance(CreateFoodDto, req.body);
    const errors = await validate(dto);

    if (errors.length > 0){
        return res.status(400).json({errors: "Invalid data", details: errors});
    }

    try {

        const food = await service.create(dto);

        res.status(201).json(food);
    } catch (error: any){
        console.log("Error creating food: ", error.message);
        res.status(500).json({errors: error.message});
        return;
    }
})

// GET FOOD: DUNG DE GOI PHUONG THUC GET -> LAY THONG TIN CUA FOOD ======================================================================================================================================================

router.get('/', async (req: Request, res: Response) => {
    try{

        const food = await service.review();
        res.status(200).json(food);
    } catch (error: any){

        console.log("Error getting food: ", error.message);
        res.status(500).json({errors: error.message});
        return;
    }
})

// UPDATE FOOD: DUNG DE GOI PHUONG THUC PUT -> UPDATE THONG TIN CUA FOOD (CHI CO MANAGER MOI DUOC UPDATE) ======================================================================================================================================================

router.put("/:id", authMiddleware([Role.Manager]), async (req: Request, res: Response) => {
    const dto = plainToInstance(UpdateFoodDto, req.body);

    const errors = await validate(dto);
    if (errors.length > 0){
        res.status(400).json({errors: "Invalid data", details: errors});
    }

    try {

        // update food
        const updateFood = await service.update(req.params.id, dto);

        // Kiem tra update co thanh cong hya khong
        if (!updateFood){
            return res.status(404).json({errors: "Food not found!"});
        }

        res.json(updateFood);
    } catch (error: any){

        console.log("Error updating animals: ", error.message);
        res.status(500).json({errors: error.message});
        return;
    }
})

// DELETE FOOD: DUNG DE GOI PHUONG THUC DELETE ->  XOA THONG TIN CUA FOOD (CHI CO MANAGER MOI DUOC XOA)======================================================================================================================================================

router.delete("/:id", authMiddleware([Role.Manager]), async (req: Request, res: Response) => {
    
    // Chi co manager moi duoc xoa thong tin cua food di
    try {

        // Delete food
        const deleteFood = await service.delete(req.params.id);

        // Kiem tra xem delete co thanh cong hay khong
        if (!deleteFood){
            res.status(404).json({errors: "Food not found!"});
        }

        res.json({message: "Delete successfully!"});
    } catch (error: any){
        console.log("Error deleting animals: ", error.message);
        res.status(500).json({errors: error.message});
        return;
    }
})

export default router;