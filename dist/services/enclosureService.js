"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EnclosureService = void 0;
const dataBase_1 = __importDefault(require("../config/dataBase"));
class EnclosureService {
    // HAM DUNG DE TAO RA MOT ENCLOSURE (CHI CO MANAGER MOI DUOC CREATE)
    async create(dto) {
        const connection = await dataBase_1.default.getConnection();
        try {
            // Kiem tra enclosure da ton tai hay chua
            const [rows] = await connection.query('SELECT idEnclosure FROM enclosures WHERE idEnclosure = ?', [dto.idEnclosure]);
            if (rows.length > 0) {
                throw Error(`Enclosure has id ${dto.idEnclosure} was exists!`);
            }
            // Sau khi kiem tra neu dung -> them mot enclosure vao
            await connection.query('INSERT INTO enclosures (idEnclosure, nameEnclosure, areaSize, climate, capacity) VALUES (?, ?, ?, ?, ?)', [dto.idEnclosure, dto.nameEnclosure, dto.areaSize, dto.climate, dto.capacity]);
            return ({
                idEnclosure: dto.idEnclosure,
                nameEnclosure: dto.nameEnclosure,
                areaSize: dto.areaSize,
                climate: dto.climate,
                capacity: dto.capacity
            });
        }
        finally {
            connection.release();
        }
    }
    // HAM DUNG DE XUAT THONG TIN CUA ENCLOSURE 
    async review() {
        const connection = await dataBase_1.default.getConnection();
        try {
            const [rows] = await connection.query('SELECT * FROM enclosures');
            for (let i = 0; i < Number(rows.length > 0); i++) {
                console.log(rows);
            }
        }
        finally {
            connection.release();
        }
    }
    // HAM DUNG DE UPDATE THONG TIN CUA ENCLOSURE (CHI CO MANAGER MOI DUOC UPDATE)
    async update(id, dto) {
        const connection = await dataBase_1.default.getConnection();
        try {
            // Kiem tra enclosreu do co ton tai khong de update
            const [rows] = await connection.query('SELECT * FROM enclosures WHERE idEnclosure = ?', [id]);
            if (rows.length === 0) {
                return null;
            }
            // Tao ra 2 mang dung de luu thong tin
            const setClauses = [];
            const values = [];
            // NameEnclosure
            setClauses.push('nameEnclosure = ?');
            values.push(dto.nameEnclosure);
            // AreaSize
            setClauses.push('areaSize = ?');
            values.push(dto.areaSize);
            // Climate
            setClauses.push('climate = ?');
            values.push(dto.climate);
            // Capacity
            setClauses.push('capacity = ?');
            values.push(dto.capacity);
            // Neu kiem tra ma khong co thong tin nao dung -> return null
            if (setClauses.length === 0) {
                return null;
            }
            values.push(id);
            await connection.query(`UPDATE enclosures SET ${setClauses.join(', ')} WHERE idEnclosure = ?`, values);
            return ({
                idEnclosure: dto.idEnclosure,
                nameEnclosure: dto.nameEnclosure,
                areaSize: dto.areaSize,
                climate: dto.climate,
                capacity: dto.capacity
            });
        }
        finally {
            connection.release();
        }
    }
    // HAM DUNG DE DELETE MOT ENCLOSURE (CHI CO MANAGER MOI DUOC DELETE)
    async delete(id) {
        const connection = await dataBase_1.default.getConnection();
        try {
            const [rows] = await connection.query('SELECT * FROM enclosures WHERE idEnclosure = ?', [id]);
            if (rows.length === 0)
                return false;
            await connection.query('DELETE FROM enclosures WHERE idEnclosure = ?', [id]);
            return true;
        }
        finally {
            connection.release();
        }
    }
}
exports.EnclosureService = EnclosureService;
