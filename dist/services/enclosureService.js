"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EnclosureService = void 0;
const enums_1 = require("../enums/enums");
const dataBase_1 = __importDefault(require("../config/dataBase"));
class EnclosureService {
    // HAM DUNG DE TAO RA MOT ENCLOSURE (CHI CO MANAGER MOI DUOC CREATE)
    async create(dto, role) {
        if (role !== "Manager") {
            throw Error("Only manager can create enclosure!");
        }
        const connection = await dataBase_1.default.getConnection();
        try {
            // Kiem tra enclosure da ton tai hay chua
            const [rows] = await connection.query('SELECT idEnclosure FROM enclosures WHERE idEnclosure = ?', [dto.idEnclosure]);
            if (rows.length > 0) {
                throw Error(`Enclosure has id ${dto.idEnclosure} was exists!`);
            }
            // Kiem tra name
            if (typeof dto.nameEnclosure !== "string" || dto.nameEnclosure.length > 100 || dto.nameEnclosure === undefined) {
                throw Error(`NameEnclosire ${dto.nameEnclosure} is InValid, must be string, length smaller or equal than 100 and not undefined`);
            }
            // Kiem tra areaSize
            if (typeof dto.areaSize !== "string" || dto.areaSize.length > 50 || dto.areaSize === undefined) {
                throw Error(`Enclosure areaSize of id ${dto.idEnclosure} was invalid, must be string, length smaller or equal than 50 and not undefined!`);
            }
            // Kiem tra climate
            if (![enums_1.Climate.Aquatic, enums_1.Climate.Desert, enums_1.Climate.Temperate, enums_1.Climate.Tropical].includes(dto.climate) || dto.climate === undefined) {
                throw Error(`Enclosure climate of id ${dto.idEnclosure} was invalid!, must be (Aquatic, Desert, Temperate, Tropical) and not undefined`);
            }
            // Kiem tra capacity
            if (typeof dto.capacity !== "number" || dto.capacity === undefined || dto.capacity < 0) {
                throw Error(`Enclosure capacity of id ${dto.idEnclosure} was invalid, must be number, not undefined and better or equal than 0!`);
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
    async update(id, dto, role) {
        if (role !== "Manager") {
            throw Error("Only manager can update enclosures!");
        }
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
            // Kiem tra nameEnclosure
            if (typeof dto.nameEnclosure === "string" && dto.nameEnclosure.length <= 100 && dto.nameEnclosure !== undefined) {
                setClauses.push('nameEnclosure = ?');
                values.push(dto.nameEnclosure);
            }
            // Kiem tra areaSize
            if (typeof dto.areaSize === "string" && dto.areaSize.length <= 50 && dto.areaSize !== undefined) {
                setClauses.push('areaSize = ?');
                values.push(dto.areaSize);
            }
            // Kiem tra climate
            if (dto.climate !== undefined) {
                if ([enums_1.Climate.Aquatic, enums_1.Climate.Desert, enums_1.Climate.Temperate, enums_1.Climate.Tropical].includes(dto.climate)) {
                    setClauses.push('climate = ?');
                    values.push(dto.climate);
                }
            }
            // Kiem tra capacity
            if (typeof dto.capacity === "number" && dto.capacity !== undefined && dto.capacity >= 0) {
                setClauses.push('capacity = ?');
                values.push(dto.capacity);
            }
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
    async delete(id, role) {
        if (role !== "Manager")
            throw new Error("Only manager can delete enclosures!");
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
