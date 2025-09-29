"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.StaffService = void 0;
const dataBase_1 = __importDefault(require("../config/dataBase"));
class StaffService {
    // HAM DUNG DE TAO RA MOT STAFF (CHI CO MANAGER MOI DUOC TAO)
    async create(dto, role) {
        //Kiem tra role
        if (role !== "Manager")
            throw Error("Only manager can create staff!");
        const connection = await dataBase_1.default.getConnection();
        try {
            // Kiem tra xem id da ton tai hay chua --- Neu ton tai -> false
            const [rows] = await connection.query('SELECT id FROM staffs WHERE id = ?', [dto.id]);
            if (rows.length > 0)
                throw Error(`Staff with id ${dto.id} already exists!`);
            // Kiem tra name
            if (typeof dto.name !== "string" || dto.name.length > 100 || dto.name == undefined) {
                throw Error(`Name ${dto.name} of staff was invalid, must is string, not undefined and length smaller or equal than 100!`);
            }
            await connection.query('INSERT INTO staffs (id, name) VALUES (?, ?)', [dto.id, dto.name]);
            return ({
                id: dto.id,
                name: dto.name,
            });
        }
        finally {
            connection.release();
        }
    }
    //HAM DUNG DE REVIEW THONG TIN CUA STAFF
    async review() {
        const connection = await dataBase_1.default.getConnection();
        try {
            const [rows] = await connection.query('SELECT * FROM staffs');
            for (let i = 0; i < Number(rows.length > 0); i++) {
                console.log(rows);
            }
        }
        finally {
            connection.release();
        }
    }
    // HAM DUNG DE UPDATE THONG TIN STAFF (CHI CO MANAGER MOI DUOC UPDATE)
    async update(id, dto, role) {
        // Kiem tra role
        if (role !== "Manager")
            throw Error("Only manager can update staff!");
        const connection = await dataBase_1.default.getConnection();
        try {
            // Lay thong tin de kiem tra
            const [rows] = await connection.query('SELECT * FROM staffs WHERE id = ?', [id]);
            // Neu khong co thong tin -> false
            if (rows.length === 0) {
                return null;
            }
            // Tao ra 2 danh sach dung de luu tru gia tri
            const setClauses = [];
            const values = [];
            // Kiem tra name
            if (typeof dto.name === 'string' && dto.name.length <= 100 && dto.name !== undefined) {
                setClauses.push('name = ?');
                values.push(dto.name);
            }
            // Neu khong co thong tin nao dung -> return null
            if (setClauses.length === 0) {
                return null;
            }
            values.push(id);
            await connection.query(`UPDATE staffs SET ${setClauses.join(', ')} WHERE id = ?`, values);
            return ({
                id: dto.id,
                name: dto.name,
            });
        }
        finally {
            connection.release();
        }
    }
    // HAM DUNG DE DELTE STAFF (CHI CO MANAGER MOI DUOC DELETE)
    async delete(id, role) {
        // Kiem tra role
        if (role !== "Manager") {
            throw Error("Only manager can delete staff!");
        }
        const connection = await dataBase_1.default.getConnection();
        try {
            // Kiem tra xem staff co ton tai khong de xoa
            const [rows] = await connection.query('SELECT * FROM staffs WHERE id = ?', [id]);
            if (rows.length === 0)
                return false;
            await connection.query('DELETE FROM staffs WHERE id = ?', [id]);
            return true;
        }
        finally {
            connection.release();
        }
    }
    // HAM DUNG DE CHO DONG VAT AN
    async feedAnimal(staffId, animalId, foodId, quantity) {
        const connection = await dataBase_1.default.getConnection();
        try {
            // Kiem tra id staff cho an co ton tai khong
            const [staffRows] = await connection.query('SELECT * FROM staffs WHERE id = ?', [staffId]);
            if (staffRows.length === 0) {
                throw Error("Staff not found!");
            }
            // Kiem tra animal co ton tai khong
            const [animalRows] = await connection.query('SELECT * FROM animals WHERE id = ?', [animalId]);
            if (animalRows.length === 0) {
                throw Error("Animal not found!");
            }
            // Kiem tra food co ton tai khong
            const [foodRows] = await connection.query('SELECT * FROM foods WHERE idFood = ?', [foodId]);
            if (foodRows.length === 0) {
                throw Error("Food not found!");
            }
            // Kiem tra quantity
            const [recordRows] = await connection.query('SELECT quantity FROM feed_records WHERE animalIdFeedRecord = ? AND foodId = ?', [animalId, foodId]);
            const currentQuantity = recordRows[0]?.quantity || 0;
            if (currentQuantity < quantity) {
                throw Error("Insufficient quantity!");
            }
            // Update
            const feedAt = new Date();
            const [existingRecord] = await connection.query('SELECT idFeedRecord FROM feed_records WHERE animalIdFeedRecord = ? AND foodId = ?', [animalId, foodId]);
            if (existingRecord.length > 0) {
                await connection.query('UPDATE feed_records SET quantity = quantity - ?, feedAt = ? WHERE animalIdFeedRecord = ? AND foodId = ?', [quantity, feedAt, animalId, foodId]);
            }
            else {
                await connection.query('INSERT INTO feed_records (idFeedRecord, animalIdFeedRecord, foodId, quantity, feedAt) VALUES (?, ?, ?, ?, ?)', [`REC${Date.now()}`, animalId, foodId, quantity, feedAt]);
            }
            return true;
        }
        finally {
            connection.release();
        }
    }
    // HAM DUNG DE TAO BAO CAO CHO AN
    async createFeedRecord(staffId, feedRecord) {
        const connection = await dataBase_1.default.getConnection();
        try {
            // Kiem tra thong tin staff co ton tai hay khong
            const [staffRows] = await connection.query('SELECT * FROM staffs WHERE id = ?', [staffId]);
            if (staffRows.length === 0) {
                throw Error("Staff not found!");
            }
            // Kiem tra thong tin animal co ton tai hay khong
            const [animalRows] = await connection.query('SELECT * FROM animals WHERE id = ?', [feedRecord.animalIdFeedRecord]);
            if (animalRows.length === 0) {
                throw Error("Animal not found!");
            }
            // Kiem tra thong tin food co ton tai hay khong
            const [foodRows] = await connection.query('SELECT * FROM foods WHERE idFood = ?', [feedRecord.foodId]);
            if (foodRows.length === 0) {
                throw Error("Food not found!");
            }
            await connection.query('INSERT INTO feed_records (idFeedRecord, animalIdFeedRecord, foodId, quantity, feedAt) VALUES (?, ?, ?, ?, ?)', [feedRecord.idFeedRecord, feedRecord.animalIdFeedRecord, feedRecord.foodId, feedRecord.quantity, feedRecord.feedAt]);
            return ({
                idFeedRecord: feedRecord.idFeedRecord,
                animalIdFeedRecord: feedRecord.animalIdFeedRecord,
                foodId: feedRecord.foodId,
                quantity: feedRecord.quanity,
                feedAt: feedRecord.feedAt
            });
        }
        finally {
            connection.release();
        }
    }
    // HAM DUNG DE TIM KIEM THONG TIN CUA ENCLOSURE
    async searchInfoEnclosure(staffId, enclosureId) {
        const connection = await dataBase_1.default.getConnection();
        try {
            // Kiem tra thong tin cua staff neu muon search
            const [staffRows] = await connection.query('SELECT * FROM staffs WHERE id = ?', [staffId]);
            if (staffRows.length === 0)
                throw Error("Staff not found!");
            // Kiem tra enclosure do co ton tai hay khong
            const [rows] = await connection.query('SELECT * FROM enclosures WHERE idEnclosure = ?', [enclosureId]);
            return rows.length > 0;
        }
        finally {
            connection.release();
        }
    }
    // HAM DUNG DE TIM KIEM THONG TIN CUA ANIMAL
    async searchInfoAnimal(staffId, animalId) {
        const connection = await dataBase_1.default.getConnection();
        try {
            // Kiem tra thong tin cua staff neu muon search
            const [staffRows] = await connection.query('SELECT * FROM staffs WHERE id = ?', [staffId]);
            if (staffRows.length === 0)
                throw Error("Staff not found!");
            // Kiem tra animal do co ton tai hay khong
            const [rows] = await connection.query('SELECT * FROM animals WHERE id = ?', [animalId]);
            return rows.length > 0;
        }
        finally {
            connection.release();
        }
    }
    // HAM DUNG DE TIM KIEM THONG TIN CUA FOOD
    async searchFood(staffId, foodId) {
        const connection = await dataBase_1.default.getConnection();
        try {
            // Kiem tra thong tin cua staff neu muon search
            const [staffRows] = await connection.query('SELECT * FROM staffs WHERE id = ?', [staffId]);
            if (staffRows.length === 0) {
                throw Error("Staff not found!");
            }
            // Kiem tra food do co ton tai hay khong
            const [rows] = await connection.query('SELECT * FROM foods WHERE idFood = ?', [foodId]);
            return rows.length > 0;
        }
        finally {
            connection.release();
        }
    }
    // HAM DUNG DE TIM KIEM THONG TIN CUA FEEDRECORD
    async searchFeedRecord(staffId, feedRecordId) {
        const connection = await dataBase_1.default.getConnection();
        try {
            // Kiem tra thong tin cua staff neu muon search
            const [staffRows] = await connection.query('SELECT * FROM staffs WHERE id = ?', [staffId]);
            if (staffRows.length === 0) {
                throw Error("Staff not found!");
            }
            // Kiem tra feedRecord do co ton tai hay khong
            const [rows] = await connection.query('SELECT * FROM feed_records WHERE idFeedRecord = ?', [feedRecordId]);
            return rows.length > 0;
        }
        finally {
            connection.release();
        }
    }
}
exports.StaffService = StaffService;
