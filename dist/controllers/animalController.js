"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const createAnimalDto_1 = require("../dtos/animal/createAnimalDto");
const updateAnimalDto_1 = require("../dtos/animal/updateAnimalDto");
const animalService_1 = require("../services/animalService");
const router = (0, express_1.Router)(); // Dung de su dung GET, POST, ... de call API
const service = new animalService_1.animalService(); // Dung de su dung INSERT, SELECT, ... de call SQL
// CREATE ANIMAL: DUNG DE GOI PHUONG THUC POST -> TAO RA MOT ANIMAL (CHI CO MANAGER MOI DUOC TAO) ======================================================================================================================================================
// Dinh nghia post tai duong dan goc("/")
router.post("/", async (req, res) => {
    // Kiem tra req co rong va ton tai khong
    if (!req.body || Object.keys(req.body).length === 0) {
        return res.status(400).json({ errors: "Request body is empty or missing!" });
    }
    console.log("Received body: ", req.body);
    const dto = (0, class_transformer_1.plainToInstance)(createAnimalDto_1.CreateAnimalDto, req.body); // Chuyen doi JSON thanh obj => giup anh xa vao class
    const errors = await (0, class_validator_1.validate)(dto); // Kiem tra neu co loi
    if (errors.length > 0) {
        return res.status(400).json({ errors: "Invalid data", details: errors });
    }
    try {
        // Chi co manager moi duoc them animal vao so thu 
        const role = req.query.role;
        if (role != "Manager") {
            return res.status(403).json({ error: `Only manager can create animal!` });
        }
        const animal = service.create(dto, role);
        res.status(201).json(animal); // gui trang thai 201 (Created) va du lieu json
    }
    catch (error) {
        console.log("Ereor creating animal: ", error.message);
        res.status(500).json({ errors: error.message }); // tra ve loi 500 (Internal Server Error) cung thong diep loi error message
    }
});
// GET ANIMAL: DUNG DE GOI PHUONG THUC GET -> LAY THONG TIN CUA ANIMAL ======================================================================================================================================================
router.get("/", async (req, res) => {
    try {
        // Lay thong tin animal
        const animal = service.review();
        res.status(200).json(animal);
    }
    catch (error) {
        console.log("Error getting animal: ", error.message);
        res.status(500).json({ errors: error.message });
    }
});
// UPDATE ANIMAL: DUNG DE GOI PHUONG THUC UPDATE -> UPDATE THONG TIN CUA ANIMAL (CHI CO MANAGER MOI CO THE UPDATE) ======================================================================================================================================================
router.put("/:id", async (req, res) => {
    const dto = (0, class_transformer_1.plainToInstance)(updateAnimalDto_1.UpdateAnimalDto, req.body);
    const errors = await (0, class_validator_1.validate)(dto);
    if (errors.length > 0) {
        res.status(400).json({ errors: "Invalid data", details: errors });
    }
    try {
        // Kiem tra role co phai la manager khong
        const role = req.query.role;
        if (role != "Manager") {
            return res.status(403).json({ error: `Only manager can update animal!` });
        }
        // Kiem tra update
        const updateAnimal = service.update(req.params.id, dto, role);
        // Neu update khong thanh cong thi bao loi
        if (!updateAnimal) {
            return res.status(404).json({ error: "Animal not found!" });
        }
        res.json(updateAnimal);
    }
    catch (error) {
        console.log("Error updating animals: ", error.message);
        res.status(500).json({ errors: error.message });
    }
});
// DELETE ANIMAL: DUNG DE GOI PHUONG THUC DELETE -> XOA MOT ANIMAL (CHI CO MANAGER MOI DUOC XOA)======================================================================================================================================================
router.delete("/:id", async (req, res) => {
    try {
        // Chi co manager moi duoc xoa animal khoiso thu 
        const role = req.query.role;
        if (role != "Manager") {
            return res.status(403).json({ error: `Only manager can delete animal!` });
        }
        // Xoa animal
        const deleteAnimal = service.delete(req.params.id, role);
        // Neu xoa khong thanh cong thi thong bao loi
        if (!deleteAnimal) {
            return res.status(404).json({ error: "Not found!" });
        }
        res.json({ message: "Delete successfully!" });
    }
    catch (error) {
        console.log("Error deteting animal: ", error.message);
        res.status(500).json({ errors: error.message });
    }
});
exports.default = router;
