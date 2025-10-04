"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.animalService = void 0;
const dataBase_1 = __importDefault(require("../config/dataBase"));
class animalService {
    // HAM DUNG DE TAO RA MOT ANIMAL (CHI CO MANAGER MOI DUOC TAO)
    async create(dto) {
        const connection = await dataBase_1.default.getConnection();
        try {
            // Check tat ca cac thong tin truoc khi create
            // Kiem tra xem idEcnlosure co ton tai khong (Neu co chuong thi moi nhot duoc)
            const [rows1] = await connection.query('SELECT idEnclosure FROM enclosures WHERE idEnclosure = ?', [dto.enclosureId]);
            // Kiem tra animal xem co ton tai chua (Neu ton tai roi thi throw Error -> animal da ton tai)
            const [rows2] = await connection.query('SELECT id FROM animals WHERE id = ?', [dto.id]);
            if (rows2.length > 0) {
                throw Error(`Animal has id ${dto.id} was exists!`);
            }
            // Kiem tra enclosureID
            if (rows1.length === 0) {
                throw Error(`Enclosure has id ${dto.enclosureId} was not found!`);
            }
            // Sau khi kiem tra neu dung -> INSERT
            await connection.query("INSERT INTO animals (id, name, age, species, gender, weight, healthStatus, enclosureId, createAt, updateAt) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)", [dto.id, dto.name, dto.age, dto.species, dto.gender, dto.weight, dto.healthStatus, dto.enclosureId, dto.createAt, dto.updateAt]);
            return ({
                id: dto.id,
                name: dto.name,
                age: dto.age,
                species: dto.species,
                gender: dto.gender,
                weight: dto.weight,
                healthStatus: dto.healthStatus,
                enclosureId: dto.enclosureId,
                createAt: dto.createAt,
                updateAt: dto.updateAt
            });
        }
        finally {
            connection.release();
        }
    }
    // HAM DUNG DE XUAT THONG TIN CUA ANIMAL
    async review() {
        const connection = await dataBase_1.default.getConnection();
        try {
            const [rows] = await connection.query('SELECT * FROM animals');
            for (let i = 0; i < Number(rows.length > 0); i++) {
                console.log(rows);
            }
        }
        finally {
            connection.release();
        }
    }
    // HAM DUNG DE UPDATE THONG TIN ANIMAL (CHI CO MANAGER MOI DUOC UPDATE)
    async update(id, dto) {
        const connection = await dataBase_1.default.getConnection();
        try {
            // Kiem tra du lieu truoc khi update
            // Kiem tra id cua animal xem co trung khong (Neu trung -> false)
            const [rows] = await connection.query('SELECT id FROM animals WHERE id = ?', [id]);
            if (rows.length === 0) {
                return null;
            }
            // Kiem tra xem enclosure moi co ton tai khong de update
            const [rows2] = await connection.query('SELECT idEnclosure FROM enclosures WHERE idEnclosure = ?', [dto.enclosureId]);
            // Tao ra 2 danh sach dung de luu tru cac thong tin roi set 1 luc
            const setClauses = [];
            const values = [];
            // Kiem tra name neu dung thi push vao 2 mang tren
            setClauses.push('name = ?');
            values.push(dto.name);
            // Kiem tra age
            setClauses.push('age = ?');
            values.push(dto.age);
            // Kiem tra species
            setClauses.push('species = ?');
            values.push(dto.species);
            // Kiem tra gender
            setClauses.push('gender = ?');
            values.push(dto.gender);
            setClauses.push('weight = ?');
            values.push(dto.weight);
            // Kiem tra healthStatus
            setClauses.push('healthStatus = ?');
            values.push(dto.healthStatus);
            // Kiem tra enclosureId
            if (rows2.length > 0) {
                setClauses.push('enclosureId = ?');
                values.push(dto.enclosureId);
            }
            // Kiem tra createAt
            setClauses.push('createAt = ?');
            values.push(dto.createAt);
            // Kiem tra updateAt
            setClauses.push('updateAt = ?');
            values.push(dto.updateAt);
            if (setClauses.length === 0) {
                return null;
            }
            values.push(id);
            await connection.query(`UPDATE animals SET ${setClauses.join(', ')} WHERE id = ?`, values);
            return ({
                id: dto.id,
                name: dto.name,
                age: dto.age,
                species: dto.species,
                gender: dto.gender,
                weight: dto.weight,
                healthStatus: dto.healthStatus,
                enclosureId: dto.enclosureId,
                createAt: dto.createAt,
                updateAt: dto.updateAt
            });
        }
        finally {
            connection.release();
        }
    }
    // HAM DUNG DE DELETE ANIMAL (CHI CO MANAGER MOI DUOC DELETE)
    async delete(id) {
        const connection = await dataBase_1.default.getConnection();
        try {
            // Kiem tra xem animal muon xoa co ton tai khong
            const [rows] = await connection.query(`SELECT * FROM animals WHERE id = ?`, [id]);
            if (rows.length === 0) {
                return false;
            }
            // Neu ton tai thi xoa
            await connection.query('DELETE FROM animals WHERE id = ?', [id]);
            return true;
        }
        finally {
            connection.release();
        }
    }
}
exports.animalService = animalService;
