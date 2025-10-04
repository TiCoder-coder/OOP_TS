"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const createFoodDto_1 = require("../dtos/food/createFoodDto");
const updateFoodDto_1 = require("../dtos/food/updateFoodDto");
const class_validator_1 = require("class-validator");
const foodService_1 = require("../services/foodService");
const class_transformer_1 = require("class-transformer");
const auth_1 = require("../middleware/auth");
const enums_1 = require("../enums/enums");
const router = (0, express_1.Router)();
const service = new foodService_1.FoodService();
// CREATE FOOD: DUNG DE GOI PHUONG THUC POST -> TAO RA FOOD (CHI CO MANAGER MOI DUOC TAO) ======================================================================================================================================================
router.post("/", (0, auth_1.authMiddleware)([enums_1.Role.Manager]), async (req, res) => {
    if (!req.body || Object.keys(req.body).length === 0) {
        return res.status(400).json({ errors: "Request body is empty or missing!" });
    }
    console.log("Received body: ", req.body);
    const dto = (0, class_transformer_1.plainToInstance)(createFoodDto_1.CreateFoodDto, req.body);
    const errors = await (0, class_validator_1.validate)(dto);
    if (errors.length > 0) {
        return res.status(400).json({ errors: "Invalid data", details: errors });
    }
    try {
        const food = await service.create(dto);
        res.status(201).json(food);
    }
    catch (error) {
        console.log("Error creating food: ", error.message);
        res.status(500).json({ errors: error.message });
        return;
    }
});
// GET FOOD: DUNG DE GOI PHUONG THUC GET -> LAY THONG TIN CUA FOOD ======================================================================================================================================================
router.get('/', async (req, res) => {
    try {
        const food = await service.review();
        res.status(200).json(food);
    }
    catch (error) {
        console.log("Error getting food: ", error.message);
        res.status(500).json({ errors: error.message });
        return;
    }
});
// UPDATE FOOD: DUNG DE GOI PHUONG THUC PUT -> UPDATE THONG TIN CUA FOOD (CHI CO MANAGER MOI DUOC UPDATE) ======================================================================================================================================================
router.put("/:id", (0, auth_1.authMiddleware)([enums_1.Role.Manager]), async (req, res) => {
    const dto = (0, class_transformer_1.plainToInstance)(updateFoodDto_1.UpdateFoodDto, req.body);
    const errors = await (0, class_validator_1.validate)(dto);
    if (errors.length > 0) {
        res.status(400).json({ errors: "Invalid data", details: errors });
    }
    try {
        // update food
        const updateFood = await service.update(req.params.id, dto);
        // Kiem tra update co thanh cong hya khong
        if (!updateFood) {
            return res.status(404).json({ errors: "Food not found!" });
        }
        res.json(updateFood);
    }
    catch (error) {
        console.log("Error updating animals: ", error.message);
        res.status(500).json({ errors: error.message });
        return;
    }
});
// DELETE FOOD: DUNG DE GOI PHUONG THUC DELETE ->  XOA THONG TIN CUA FOOD (CHI CO MANAGER MOI DUOC XOA)======================================================================================================================================================
router.delete("/:id", (0, auth_1.authMiddleware)([enums_1.Role.Manager]), async (req, res) => {
    // Chi co manager moi duoc xoa thong tin cua food di
    try {
        // Delete food
        const deleteFood = await service.delete(req.params.id);
        // Kiem tra xem delete co thanh cong hay khong
        if (!deleteFood) {
            res.status(404).json({ errors: "Food not found!" });
        }
        res.json({ message: "Delete successfully!" });
    }
    catch (error) {
        console.log("Error deleting animals: ", error.message);
        res.status(500).json({ errors: error.message });
        return;
    }
});
exports.default = router;
