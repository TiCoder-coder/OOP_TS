"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const createFoodDto_1 = require("../dtos/food/createFoodDto");
const updateFoodDto_1 = require("../dtos/food/updateFoodDto");
const class_validator_1 = require("class-validator");
const foodService_1 = require("../services/foodService");
const class_transformer_1 = require("class-transformer");
const router = (0, express_1.Router)();
const service = new foodService_1.FoodService();
// CREATE FOOD: DUNG DE GOI PHUONG THUC POST -> TAO RA FOOD (CHI CO MANAGER MOI DUOC TAO) ======================================================================================================================================================
router.post("/", async (req, res) => {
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
        // Chi co manager moi duoc them food
        const role = req.query.role;
        if (role != "Manager") {
            return res.status(403).json({ error: `Only manager can create food!` });
        }
        const food = service.create(dto, role);
        res.status(201).json(food);
    }
    catch (error) {
        console.log("Error creating food: ", error.message);
        res.status(500).json({ errors: error.message });
    }
});
// GET FOOD: DUNG DE GOI PHUONG THUC GET -> LAY THONG TIN CUA FOOD ======================================================================================================================================================
router.get('/', async (req, res) => {
    try {
        const food = service.review();
        res.status(200).json(food);
    }
    catch (error) {
        console.log("Error getting food: ", error.message);
        res.status(500).json({ errors: error.message });
    }
});
// UPDATE FOOD: DUNG DE GOI PHUONG THUC PUT -> UPDATE THONG TIN CUA FOOD (CHI CO MANAGER MOI DUOC UPDATE) ======================================================================================================================================================
router.put("/:id", async (req, res) => {
    const dto = (0, class_transformer_1.plainToInstance)(updateFoodDto_1.UpdateFoodDto, req.body);
    const errors = await (0, class_validator_1.validate)(dto);
    if (errors.length > 0) {
        res.status(400).json({ errors: "Invalid data", details: errors });
    }
    try {
        const role = req.query.role;
        if (role != "Manager") {
            return res.status(403).json({ error: `Only manager can update food!` });
        }
        // update food
        const updateFood = service.update(req.params.id, dto, req.query.role);
        // Kiem tra update co thanh cong hya khong
        if (!updateFood) {
            return res.status(404).json({ errors: "Food not found!" });
        }
        res.json(updateFood);
    }
    catch (error) {
        console.log("Error updating animals: ", error.message);
        res.status(500).json({ errors: error.message });
    }
});
// DELETE FOOD: DUNG DE GOI PHUONG THUC DELETE ->  XOA THONG TIN CUA FOOD (CHI CO MANAGER MOI DUOC XOA)======================================================================================================================================================
router.delete("/:id", async (req, res) => {
    // Chi co manager moi duoc xoa thong tin cua food di
    try {
        const role = req.query.role;
        if (role != "Manager") {
            return res.status(403).json({ error: `Only manager can delete food!` });
        }
        // Delete food
        const deleteFood = service.delete(req.params.id, req.query.role);
        // Kiem tra xem delete co thanh cong hay khong
        if (!deleteFood) {
            res.status(404).json({ errors: "Food not found!" });
        }
        res.json({ message: "Delete successfully!" });
    }
    catch (error) {
        console.log("Error deleting animals: ", error.message);
        res.status(500).json({ errors: error.message });
    }
});
exports.default = router;
