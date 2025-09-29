"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FeedRecordService = void 0;
const dataBase_1 = __importDefault(require("../config/dataBase"));
class FeedRecordService {
    // HAM DUNG DE TAO RA FEEDRECORD
    async create(dto) {
        const connection = await dataBase_1.default.getConnection();
        try {
            // Kiem tra idFeedRecord da ton tai hay chua --- Neu ton tai -> false
            const [rows] = await connection.query('SELECT idFeedRecord FROM feed_records WHERE idFeedRecord = ?', [dto.idFeedRecord]);
            // Kiem tra idfood co ton tai khong --- Neu ton tai -> true
            const [rows1] = await connection.query('SELECT idFood FROM foods WHERE idFood = ?', [dto.foodId]);
            // Kiem tra xem animals co ton tai khong --- Neu ton tai -> true
            const [rows2] = await connection.query('SELECT id FROM animals WHERE id = ?', [dto.animalIdFeedRecord]);
            if (rows.length > 0) {
                throw Error(`FeedRecord has id ${dto.idFeedRecord} was exists!`);
            }
            if (typeof dto.animalIdFeedRecord !== "string" || dto.animalIdFeedRecord === undefined || rows2.length === 0) {
                throw Error(`AnimalId ${dto.animalIdFeedRecord} in feedRecord not found!`);
            }
            if (typeof dto.foodId !== "string" || dto.foodId === undefined || rows1.length === 0) {
                throw Error(`FoodId ${dto.foodId} in feedRecord not found!`);
            }
            // Kiem tra quantity
            if (typeof dto.quantity !== "number" && dto.quantity === undefined || dto.quantity < 0) {
                throw Error(`Quantity ${dto.quantity} in feedRecord must is number, not undefined and larger or equal than 0!`);
            }
            // create
            await connection.query('INSERT INTO feed_records (idFeedRecord, animalIdFeedRecord, foodId, quantity, feedAt) VALUES (?, ?, ?, ?, ?)', [dto.idFeedRecord, dto.animalIdFeedRecord, dto.foodId, dto.quantity, dto.feedAt]);
            return ({
                idFeedRecord: dto.idFeedRecord,
                animalIdFeedRecord: dto.animalIdFeedRecord,
                foodId: dto.foodId,
                quantity: dto.quantity,
                feedAt: dto.feedAt
            });
        }
        finally {
            connection.release();
        }
    }
    // HAM DUNG DE REVIEW LAI FEEDRECORD
    async review() {
        const connection = await dataBase_1.default.getConnection();
        try {
            const [rows] = await connection.query('SELECT * FROM feed_records');
            for (let i = 0; i < Number(rows.length > 0); i++) {
                console.log(rows);
            }
        }
        finally {
            connection.release();
        }
    }
    // HAM DUNG DE UPDATE LAI FEEDRECORD (CHI CO MANAGER MOI DUOC UPDATE)
    async update(id, dto, role) {
        // Kiem tra role
        if (role !== "Manager") {
            throw Error("Only manager can update feed record!");
        }
        const connection = await dataBase_1.default.getConnection();
        try {
            // Kiem tra xem id cua feedRecord da ton tai chua --- Neu ton tai -> false
            const [rows] = await connection.query('SELECT idFeedRecord FROM feed_records WHERE idFeedRecord = ?', [id]);
            if (rows.length === 0) {
                return null;
            }
            // Kiem tra xem food co ton tai khong --- Neu ton tai -> true
            const [rows1] = await connection.query('SELECT idFood FROM foods WHERE idFood = ?', [dto.foodId]);
            // Kiem tra xem animals co ton tai khong -- Neu ton tai -> true
            const [rows2] = await connection.query('SELECT id FROM animals WHERE id = ?', [dto.animalIdFeedRecord]);
            // Tao ra mang dung de luu tru thong tin
            const setClauses = [];
            const values = [];
            // Kiem tra animal id
            if (rows2.length > 0) {
                setClauses.push('animalIdFeedRecord = ?');
                values.push(dto.animalIdFeedRecord);
            }
            // Kiem tra food id
            if (rows1.length > 0) {
                setClauses.push('foodId = ?');
                values.push(dto.foodId);
            }
            // Kiem tra quantity
            if (typeof dto.quantity === "number" && dto.quantity !== undefined && dto.quantity >= 0) {
                setClauses.push('quantity = ?');
                values.push(dto.quantity);
            }
            // Kiem tra feedAt
            if (dto.feedAt !== undefined) {
                setClauses.push('feedAt = ?');
                values.push(dto.feedAt);
            }
            if (setClauses.length === 0) {
                return null;
            }
            values.push(id);
            await connection.query(`UPDATE feed_records SET ${setClauses.join(', ')} WHERE idFeedRecord = ?`, values);
            return ({
                idFeedRecord: dto.idFeedRecord,
                animalIdFeedRecord: dto.animalIdFeedRecord,
                foodId: dto.foodId,
                quantity: dto.quantity,
                feedAt: dto.feedAt
            });
        }
        finally {
            connection.release();
        }
    }
    async delete(id, role) {
        if (role !== "Manager")
            throw new Error("Only manager can delete feed record!");
        const connection = await dataBase_1.default.getConnection();
        try {
            // Kiem tra xem feedRecord co ton tai khong de xoa
            const [rows] = await connection.query('SELECT * FROM feed_records WHERE idFeedRecord = ?', [id]);
            // Neu khong ton tai --- false
            if (rows.length === 0) {
                return false;
            }
            await connection.query('DELETE FROM feed_records WHERE idFeedRecord = ?', [id]);
            return true;
        }
        finally {
            connection.release();
        }
    }
}
exports.FeedRecordService = FeedRecordService;
