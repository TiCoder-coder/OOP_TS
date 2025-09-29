import {Router, Request, Response} from "express"
import { CreateFoodDto } from "../dtos/food/createFoodDto"
import { UpdateFoodDto } from "../dtos/food/updateFoodDto"
import {validate} from "class-validator"
import { FoodService } from "../services/foodService"
import { plainToInstance } from "class-transformer"

const router = Router();
const service = new FoodService();

// CREATE FOOD: DUNG DE GOI PHUONG THUC POST -> TAO RA FOOD (CHI CO MANAGER MOI DUOC TAO) ======================================================================================================================================================

router.post("/", async (req: Request, res: Response) => { 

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

        // Chi co manager moi duoc them food
        const role = req.query.role as string;
        if (role != "Manager"){
            return res.status(403).json({error: `Only manager can create food!`});
        }
        const food = service.create(dto, role);

        res.status(201).json(food);
    } catch (error: any){
        console.log("Error creating food: ", error.message);
        res.status(500).json({errors: error.message});
    }
})

// GET FOOD: DUNG DE GOI PHUONG THUC GET -> LAY THONG TIN CUA FOOD ======================================================================================================================================================

router.get('/', async (req: Request, res: Response) => {
    try{

        const food = service.review();
        res.status(200).json(food);
    } catch (error: any){

        console.log("Error getting food: ", error.message);
        res.status(500).json({errors: error.message});
    }
})

// UPDATE FOOD: DUNG DE GOI PHUONG THUC PUT -> UPDATE THONG TIN CUA FOOD (CHI CO MANAGER MOI DUOC UPDATE) ======================================================================================================================================================

router.put("/:id", async (req: Request, res: Response) => {
    const dto = plainToInstance(UpdateFoodDto, req.body);

    const errors = await validate(dto);
    if (errors.length > 0){
        res.status(400).json({errors: "Invalid data", details: errors});
    }

    try {

        const role = req.query.role as string;
        if (role != "Manager"){
            return res.status(403).json({error: `Only manager can update food!`});
        }

        // update food
        const updateFood = service.update(req.params.id, dto, req.query.role as "Manager");

        // Kiem tra update co thanh cong hya khong
        if (!updateFood){
            return res.status(404).json({errors: "Food not found!"});
        }

        res.json(updateFood);
    } catch (error: any){

        console.log("Error updating animals: ", error.message);
        res.status(500).json({errors: error.message});
    }
})

// DELETE FOOD: DUNG DE GOI PHUONG THUC DELETE ->  XOA THONG TIN CUA FOOD (CHI CO MANAGER MOI DUOC XOA)======================================================================================================================================================

router.delete("/:id", async (req: Request, res: Response) => {
    
    // Chi co manager moi duoc xoa thong tin cua food di
    try {

        const role = req.query.role as string;
        if (role != "Manager"){
            return res.status(403).json({error: `Only manager can delete food!`});
        }

        // Delete food
        const deleteFood = service.delete(req.params.id, req.query.role as "Manager");

        // Kiem tra xem delete co thanh cong hay khong
        if (!deleteFood){
            res.status(404).json({errors: "Food not found!"});
        }

        res.json({message: "Delete successfully!"});
    } catch (error: any){
        console.log("Error deleting animals: ", error.message);
        res.status(500).json({errors: error.message});
    }
})

export default router;