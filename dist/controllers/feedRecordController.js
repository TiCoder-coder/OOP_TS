"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express"); // Router: dung de dinh nghia duong dan cho ung dung, Request: yeu cau http, Response: dai hien cho phan hoi
const class_transformer_1 = require("class-transformer"); // dung de chuyen mot object thong thuong trong DTO thanh instance
const class_validator_1 = require("class-validator"); // dung de kiem tra tinh hop le cua du lieu trong DTO
const createFeedRecordDto_1 = require("../dtos/feedRecord/createFeedRecordDto");
const updateFeedRecordDto_1 = require("../dtos/feedRecord/updateFeedRecordDto");
const feedRecordService_1 = require("../services/feedRecordService");
const auth_1 = require("../middleware/auth");
const enums_1 = require("../enums/enums");
const router = (0, express_1.Router)(); // dung de dinh nghia cac endpoint cho CRUD trong Animal
const service = new feedRecordService_1.FeedRecordService();
//CREATE NEW FEEDRECORD: DUNG DE GOI PHUONG THUC POST -> TAO RA FEEDRECORD - BAO CAO CHO AN ==================================================================================================================================================================================================================
router.post("/", (0, auth_1.authMiddleware)([enums_1.Role.Manager, enums_1.Role.Staff]), async (req, res) => {
    if (!req.body || Object.keys(req.body).length === 0) {
        return res.status(400).json({ errors: "Request body is empty or missing!" });
    }
    console.log("Received body: ", req.body);
    const dto = (0, class_transformer_1.plainToInstance)(createFeedRecordDto_1.CreateFeedRecordDto, req.body); // chuyen doi du lieu json (createFeedRecordDto) thanh instance
    const errors = await (0, class_validator_1.validate)(dto);
    if (errors.length > 0) {
        return res.status(400).json({ errors: "Invalid data", details: errors }); // in ra loi 400 (Bad Request) -- du lieu bi sai
    }
    try {
        const feedRecord = await service.create(dto); // goi phuong thuc create tu feedRecordService va truyen cho no dto, role
        res.status(201).json(feedRecord); // gui trang thai 201 (Created) va du lieu json
    }
    catch (error) {
        console.log("Erorr creating feedRecord: ", error.message);
        res.status(500).json({ errors: error.message }); // tra ve loi 500 (Internal Server Error) cung thong diep loi error message
        return;
    }
});
//GET FEEDRECORD: DUNG DE GOI PHUONG THUC GET -> LAY THONG TIN CUA FEEDRECORD =====================================================================================================================================================================================================================
router.get("/", async (req, res) => {
    try {
        // Lay thong tin cua feedRecord
        const feedRecord = await service.review();
        res.status(200).json(feedRecord); // gui du lieu len voi kieu json
    }
    catch (error) {
        console.log("Error getting feedRecord: ", error.message);
        res.status(500).json({ errors: error.message }); // tra ve loi 500 (Internal Server Error) cung thong diep loi error message
        return;
    }
});
// UPDATE FEEDRECOR: DUNG DE GOI PHUONG THUC UPDATE -> UPDATE THONG TIN CUA FEEDRECORD (CHI CO MANAGER MOI DUOC UPDATE) ========================================================================================================================================================================================================================
router.put("/:id", (0, auth_1.authMiddleware)([enums_1.Role.Manager]), async (req, res) => {
    const dto = (0, class_transformer_1.plainToInstance)(updateFeedRecordDto_1.UpdateFeedRecordDto, req.body); // chuyen doi du lieu json (UpdateFeedReocrdDto) thanh instance
    const errors = await (0, class_validator_1.validate)(dto);
    if (errors.length > 0) {
        return res.status(400).json({ error: "Invalid data", details: errors }); // in ra loi 400 (Bad Request) -- du lieu bi sai
    }
    try {
        // update thong tin
        const updateFeedRecord = await service.update(req.params.id, dto); // goi phuong thuc update tu FeedRecordService va truyen cho no dto, role
        // Kiem tra update co thanh cong hay khong
        if (!updateFeedRecord) {
            return res.status(404).json({ error: "FeedRecord not found!" }); // in ra loi 404 (Not found) neu khong co du lieu
        }
        res.json(updateFeedRecord);
    }
    catch (error) {
        console.log("Error updating feedRecord: ", error.message);
        res.status(500).json({ error: error.message }); // tra ve loi 500 (Internal Server Error) cung thong diep loi error message
        return;
    }
});
// DELETE FEEDRECORD: DUNG DE GOI PHUONG THUC DELETE ->  XOA MOT BAO CAO (CHI CO MANAGER MOI DUOC XOA) ========================================================================================================================================================================================================================
router.delete("/:id", (0, auth_1.authMiddleware)([enums_1.Role.Manager]), async (req, res) => {
    // Chi co manager moi duoc xoa bao cao
    try {
        // Delete feedRecord
        const deleted = await service.delete(req.params.id);
        // Kiem tra delete co thanh cong hay khong
        if (!deleted) {
            return res.status(404).json({ error: "Not found!" });
        }
        res.json({ message: "Deleted successfully!" });
    }
    catch (error) {
        console.log("Error deleting feedRecord: ", error.message);
        res.status(500).json({ errors: error.message });
        return;
    }
});
exports.default = router;
