"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const createManagerDto_1 = require("../dtos/manager/createManagerDto");
const updateManagerDto_1 = require("../dtos/manager/updateManagerDto");
const managerService_1 = require("../services/managerService");
const auth_1 = require("../middleware/auth");
const enums_1 = require("../enums/enums");
const router = (0, express_1.Router)();
const service = new managerService_1.ManagerService();
// CREATE NEW MANAGER: DUNG DE GOI PHUONG THUC POST ->  TAO RA MOT MANAGER (CHI CO MANAGER MOI DUOC TAO)=================================================================================================================================================================
router.post("/", (0, auth_1.authMiddleware)([enums_1.Role.Manager]), async (req, res) => {
    if (!req.body || Object.keys(req.body).length === 0) {
        return res.status(400).json({ errors: "Request body is empty or missing" });
    }
    console.log("Received body: ", req.body);
    const dto = (0, class_transformer_1.plainToInstance)(createManagerDto_1.CreateManagerDto, req.body);
    const errors = await (0, class_validator_1.validate)(dto);
    if (errors.length > 0) {
        return res.status(400).json({ errors: "Invalid data", details: errors });
    }
    try {
        const manager = await service.create(dto);
        res.status(201).json(manager);
    }
    catch (error) {
        console.log("Error creating manager: ", error.message);
        res.status(500).json({ errors: error.message });
        return;
    }
    return dto;
});
// GET MANAGER: DUNG DE GOI PHUONG THUC GET ->  LAY THONG TIN CUA MANAGER=====================================================================================================================================================================
router.get("/", async (req, res) => {
    try {
        const managers = await service.review();
        res.status(200).json(managers);
    }
    catch (error) {
        console.log("Error getting manager: ", error.message);
        res.status(500).json({ errors: error.message });
        return;
    }
});
// UPDATE MANAGER: DUNG DE GOI PHUONG THUC PUT ->  UPDATE THONG TIN CUA MANAGER (CHI CO MANAGER MOI DUOC UPDATE)======================================================================================================================================================================
router.put("/:id", (0, auth_1.authMiddleware)([enums_1.Role.Manager]), async (req, res) => {
    const dto = (0, class_transformer_1.plainToInstance)(updateManagerDto_1.updateManagerDto, req.body);
    const errors = await (0, class_validator_1.validate)(dto);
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
    }
    catch (error) {
        console.log("Error updating manager: ", error.message);
        res.status(500).json({ errors: error.message });
        return;
    }
});
// DELETE MANAGER: DUNG DE GOI PHUONG THUC DELETE ->  XOA MANAGER (CHI CO MANAGER MOI DUOC XOA) ====================================================================================================================================================================
router.delete("/:id", (0, auth_1.authMiddleware)([enums_1.Role.Manager]), async (req, res) => {
    try {
        // Delete manager
        const deleted = await service.delete(req.params.id);
        // Kiem tra delete co thanh cong khong
        if (!deleted) {
            return res.status(404).json({ error: "Manager not found!" });
        }
        res.json({ message: "Deleted successfully!" });
    }
    catch (error) {
        console.log("Error deleting manager: ", error.message);
        res.status(500).json({ errors: error.message });
        return;
    }
});
exports.default = router;
