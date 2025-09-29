"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express"); // Router: dung de dinh nghia duong dan cho ung dung, Request: yeu cau http, Response: dai hien cho phan hoi
const class_transformer_1 = require("class-transformer"); // dung de chuyen mot object thong thuong trong DTO thanh instance
const class_validator_1 = require("class-validator"); // dung de kiem tra tinh hop le cua du lieu trong DTO
const createStaffDto_1 = require("../dtos/staff/createStaffDto");
const updateStaffDto_1 = require("../dtos/staff/updateStaffDto");
const staffService_1 = require("../services/staffService");
const createFeedRecordDto_1 = require("../dtos/feedRecord/createFeedRecordDto");
const router = (0, express_1.Router)(); // dung de dinh nghia cac endpoint cho CRUD trong Animal
const service = new staffService_1.StaffService();
//CREATE NEW STAFF: DUNG DE GOI PHUONG THUC POST ->  TAO RA MOT STAFF (CHI CO MANAGER MOI DUOC TAO) ==================================================================================================================================================================================================================
router.post("/", async (req, res) => {
    if (!req.body || Object.keys(req.body).length === 0) {
        return res.status(400).json({ errors: "Request body is empty or missing" });
    }
    console.log("Received body: ", req.body);
    const dto = (0, class_transformer_1.plainToInstance)(createStaffDto_1.CreateStaffDto, req.body); // chuyen doi du lieu json (createStaffDto) thanh instance
    const errors = await (0, class_validator_1.validate)(dto); // kiem tra tinh hop le cua dto
    if (errors.length > 0) {
        return res.status(400).json({ errors: "Invalid data", details: errors }); // in ra loi 400 (Bad Request) -- du lieu bi sai
    }
    try {
        const role = req.query.role;
        if (role != "Manager") {
            return res.status(403).json({ error: `Only manager can create staff!` });
        }
        const staff = service.create(dto, role); // goi phuong thuc create tu StaffService va truyen cho no dto, role
        res.status(201).json(staff); // gui trang thai 201 (Created) va du lieu json
    }
    catch (error) {
        console.log("Error creating staff: ", error.message);
        res.status(500).json({ errors: error.message }); // tra ve loi 500 (Internal Server Error) cung thong diep loi error message
    }
    return dto;
});
//GET STAFF: DUNG DE GOI PHUONG THUC GET ->  LAY THONG TIN STAFF =====================================================================================================================================================================================================================
router.get("/", (req, res) => {
    try {
        const staff = service.review();
        res.status(200).json(staff); // gui du lieu len voi kieu json
    }
    catch (error) {
        console.log("Error getting staff: ", error.message);
        res.status(500).json({ errors: error.message }); // tra ve loi 500 (Internal Server Error) cung thong diep loi error message
    }
});
// UPDATE STAFF: DUNG DE GOI PHUONG THUC PUT ->  UPDATE THONG TIN STAFF (CHI CO MANAGER MOI DUOC UPDATE)========================================================================================================================================================================================================================
router.put("/:id", async (req, res) => {
    //put tai duong dan goc theo id
    const dto = (0, class_transformer_1.plainToInstance)(updateStaffDto_1.UpdateStaffDto, req.body); // chuyen doi du lieu json (UpdateStaffDto) thanh instance
    const errors = await (0, class_validator_1.validate)(dto);
    if (errors.length > 0) {
        return res.status(400).json({ error: "Invalid data", details: errors }); // in ra loi 400 (Bad Request) -- du lieu bi sai
    }
    try {
        const role = req.query.role;
        if (role != "Manager") {
            return res.status(403).json({ error: `Only manager can update staff!` });
        }
        // Update staff
        const updateStaff = service.update(req.params.id, dto, role); // goi phuong thuc update tu StaffService va truyen cho no dto, role
        // Kiem tra update staff thanh cong khong
        if (!updateStaff) {
            return res.status(404).json({ error: "Staff not found!" }); // in ra loi 404 (Not found) neu khong co du lieu
        }
        res.json(updateStaff);
    }
    catch (error) {
        console.log("Error updating staff: ", error.message);
        res.status(500).json({ error: error.message }); // tra ve loi 500 (Internal Server Error) cung thong diep loi error message
    }
});
// DELETE STAFF: DUNG DE GOI PHUONG THUC DELETE ->  XOA THONG TIN STAFF (CHI CO MANAGER MOI DUOC XOA) ========================================================================================================================================================================================================================
router.delete("/:id", (req, res) => {
    try {
        const role = req.query.role;
        if (role != "Manager") {
            return res.status(403).json({ error: `Only manager can delete staff!` });
        }
        // Delete staff
        const deleted = service.delete(req.params.id, req.query.role);
        // Kiem tra xem delete staff co thanh cong khong
        if (!deleted) {
            return res.status(404).json({ error: "Not found" });
        }
        res.json({ message: "Deleted successfully!" });
    }
    catch (error) {
        console.log("Error deleting staff: ", error.message);
        res.status(500).json({ errors: error.message });
    }
});
// CREATE FEED ANIMAL: DUNG DE GOI PHUONG THUC POST ->  KIEM TRA XEM CAC THONG TIN LUC CHO ANIMAL AN ========================================================================================================================================================================================================================
// Dung de dinh nghia lai phuong thuc cho manager va staff moi duoc su dung
router.post('/feedAnimal/:staffId', async (req, res) => {
    const { animalId, foodId, quantity } = req.body;
    try {
        // Cho animal an
        const result = service.feedAnimal(req.params.staffId, animalId, foodId, quantity);
        // Kiem tra thong tin
        if (!result) {
            res.status(400).json({ error: "Invalid, Can not feed animal!" });
        }
        else {
            res.json({ message: "Animal feed successfully!" });
        }
    }
    catch (error) {
        console.log("Error, staff can not feed animal: ", error.message);
        res.status(500).json({ errors: error.message });
    }
});
// CREATE FEED RECORD: DUNG DE GOI PHUONG THUC POST ->  TAO RA FEEDRECORD -- BAO CAO CHO AN ========================================================================================================================================================================================================================
// Dung de dinh nghia lai phuong thuc cho manager va staff moi duoc su dung
router.post("/feedRecord/:staffId", async (req, res) => {
    const dto = (0, class_transformer_1.plainToInstance)(createFeedRecordDto_1.CreateFeedRecordDto, req.body);
    const dtoData = req.body;
    const errors = await (0, class_validator_1.validate)(dto);
    if (errors.length > 0) {
        res.status(400).json({ errors: "Invalid data", details: errors });
    }
    try {
        const feedRecord = service.createFeedRecord(req.params.staffId, dtoData);
        res.status(201).json(feedRecord);
    }
    catch (error) {
        console.log("Error staff creating feedRecord: ", error.message);
        res.status(500).json({ errors: error.message });
    }
});
// GET ENCLOSURE: DUNG DE GOI PHUONG THUC GET ->  LAY THONG TIN CUA ENLOSURE ========================================================================================================================================================================================================================
// Dung de dinh nghia lai phuong thuc cho manager va staff moi duoc su dung
router.get("/searchEnclosure/:staffId/:idToSearch", async (req, res) => {
    try {
        const enclosure = service.searchInfoEnclosure(req.params.staffId, req.params.idToSearch);
        if (enclosure) {
            res.json(enclosure);
        }
        else {
            res.status(404).json({ errors: "No search have enclosure!" });
        }
    }
    catch (error) {
        console.log("Error staff getting enclosure: ", error.message);
        res.status(500).json({ errors: error.message });
    }
});
// GET ANIMAL: DUNG DE GOI PHUONG THUC GET ->  LAY THONG TIN CUA ANIMAL ========================================================================================================================================================================================================================
// Dung de dinh nghia lai phuong thuc cho manager va staff moi duoc su dung
router.get("/searchAnimal/:idStaff/:idAnimal", async (req, res) => {
    try {
        const animal = service.searchInfoAnimal(req.params.idStaff, req.params.idAnimal);
        if (animal) {
            res.json(animal);
        }
        else {
            res.status(404).json({ errors: "No seach have animal" });
        }
    }
    catch (error) {
        console.log("Error staff getting animal: ", error.message);
        res.status(500).json({ errors: error.message });
    }
});
// GET FOOD: DUNG DE LAY THONG TIN CUA FOOD ========================================================================================================================================================================================================================
// Dung de dinh nghia lai phuong thuc cho manager va staff moi duoc su dung
router.get("/searchFood/:idStaff/:idFood", async (req, res) => {
    try {
        const food = service.searchFood(req.params.idStaff, req.params.idFood);
        if (food) {
            res.json(food);
        }
        res.status(404).json({ errors: "No search have food!" });
    }
    catch (error) {
        console.log("Error staff getting food: ", error.message);
        res.status(500).json({ errors: error.message });
    }
});
// GET FEED RECORD: DUNG DE LAY THONG TIN CUA FEEDRECORD ========================================================================================================================================================================================================================
// Dung de dinh nghia lai phuong thuc cho manager va staff moi duoc su dung
router.get("searchFeedRecord/:idStaff/:idFeedRecord", async (req, res) => {
    try {
        const feedRecord = service.searchFeedRecord(req.params.idStaff, req.params.idFeedRecord);
        if (feedRecord) {
            res.json(feedRecord);
        }
        res.status(404).json({ error: "No search have feedRecord" });
    }
    catch (error) {
        console.log("Error staff getting feedRecord: ", error.message);
        res.status(500).json({ errors: error.message });
    }
});
exports.default = router;
