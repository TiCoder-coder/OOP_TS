import {Router, Request, Response} from "express"
import { plainToInstance } from "class-transformer"
import {validate} from "class-validator"
import { CreateAnimalDto } from "../dtos/animal/createAnimalDto"
import { UpdateAnimalDto } from "../dtos/animal/updateAnimalDto"
import { animalService } from "../services/animalService"
import { authMiddleware } from "../middleware/auth"
import { Role } from "../enums/enums"

const router = Router();                                                                            // Dung de su dung GET, POST, ... de call API
const service = new animalService()                                                                 // Dung de su dung INSERT, SELECT, ... de call SQL


// ---------------------------------------- CAC CRUD SE KET HOP VOI authMiddleware DE KIEM TRA TOKEN VA TOLE CO DUNG KHONG  ----------------------------------------


// CREATE ANIMAL: DUNG DE GOI PHUONG THUC POST -> TAO RA MOT ANIMAL (CHI CO MANAGER MOI DUOC TAO) ======================================================================================================================================================

// Dinh nghia post tai duong dan goc("/")
router.post("/", authMiddleware([Role.Manager]), async (req: Request, res: Response) => {
    
    // Kiem tra req co rong va ton tai khong
    if (!req.body || Object.keys(req.body).length === 0) {
        return res.status(400).json({ errors: "Request body is empty or missing!" });
    }

    console.log("Received body: ", req.body);

    const dto = plainToInstance(CreateAnimalDto, req.body);                                         // Chuyen doi JSON thanh obj => giup anh xa vao class
    const errors = await validate(dto);                                                             // Kiem tra neu co loi
    
    if (errors.length > 0){
        return res.status(400).json({errors: "Invalid data", details: errors});
    }
    try {


        const animal = await service.create(dto);
        res.status(201).json(animal);                                                               // gui trang thai 201 (Created) va du lieu json
    } catch (error: any){
        console.log("Error creating animal: ", error.message);
        res.status(500).json({errors: error.message});                                              // tra ve loi 500 (Internal Server Error) cung thong diep loi error message
        return;
    }
});

// GET ANIMAL: DUNG DE GOI PHUONG THUC GET -> LAY THONG TIN CUA ANIMAL ======================================================================================================================================================

router.get("/", async(req: Request, res: Response) => {
    try {

        // Lay thong tin animal
        const animal = await service.review();
        res.status(200).json(animal);

    } catch (error: any){

        console.log("Error getting animal: ", error.message);
        res.status(500).json({errors: error.message});
        return;
    }
})

// UPDATE ANIMAL: DUNG DE GOI PHUONG THUC UPDATE -> UPDATE THONG TIN CUA ANIMAL (CHI CO MANAGER MOI CO THE UPDATE) ======================================================================================================================================================

router.put("/:id", authMiddleware([Role.Manager]), async (req: Request, res: Response) => {

    const dto = plainToInstance(UpdateAnimalDto, req.body);
    const errors = await validate(dto);

    if (errors.length > 0){
        res.status(400).json({errors: "Invalid data", details: errors});
    }
    try {

        // Kiem tra update
        const updateAnimal = await service.update(req.params.id, dto);

        // Neu update khong thanh cong thi bao loi
        if (!updateAnimal){
            return res.status(404).json({error: "Animal not found!"});
        }

        res.json(updateAnimal);
    } catch (error: any){

        console.log("Error updating animals: ", error.message);
        res.status(500).json({errors: error.message});
        return;
    }
})

// DELETE ANIMAL: DUNG DE GOI PHUONG THUC DELETE -> XOA MOT ANIMAL (CHI CO MANAGER MOI DUOC XOA)======================================================================================================================================================

router.delete("/:id", authMiddleware([Role.Manager]), async (req: Request, res: Response) => {

    try{

        // Xoa animal
        const deleteAnimal = await service.delete(req.params.id);

        // Neu xoa khong thanh cong thi thong bao loi
        if (!deleteAnimal){
            return res.status(404).json({error: "Not found!"});
        }

        res.json({message: "Delete successfully!"});
    } catch (error: any){

        console.log("Error deteting animal: ", error.message);
        res.status(500).json({errors: error.message});
        return;
    }
})

export default router;