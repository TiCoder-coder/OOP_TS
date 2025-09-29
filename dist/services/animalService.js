"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.animalService = void 0;
const enums_1 = require("../enums/enums");
const dataBase_1 = __importDefault(require("../config/dataBase"));
class animalService {
    // HAM DUNG DE TAO RA MOT ANIMAL (CHI CO MANAGER MOI DUOC TAO)
    async create(dto, role) {
        // Kiem tra role
        if (role !== 'Manager') {
            throw Error("Only manager can create animals");
        }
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
            // Kuem tra name
            if (typeof dto.name !== "string" || dto.name.length > 100 || dto.name === undefined) {
                throw Error(`The name ${dto.name} of animal is invalid, must be string, length smaller or equal than 0 and not undefined`);
            }
            // Kiem tra age
            if (typeof dto.age !== 'number' || dto.age === undefined || dto.age < 0) {
                throw Error(`Age of animal ${dto.id} must larger or equal than 0, is number and not undefined!`);
            }
            // Kiem tra species
            if (typeof dto.species !== "string" || dto.species.length > 100 || dto.species === undefined) {
                throw Error(`Species ${dto.species} is invalid; must be string, length smaller or equal than 0 and not undefined`);
            }
            // Kiem tra gender
            if (![enums_1.Gender.Male, enums_1.Gender.Female].includes(dto.gender) || dto.gender === undefined) {
                throw Error(`The gender of animal has id ${dto.id} is invalid, must be 'Male' or 'Female'!`);
            }
            // Kiem tra weight
            if (typeof dto.weight !== "number" || dto.weight < 0 || dto.weight === undefined) {
                throw Error(`The weight ${dto.weight} is invalid; must be number, larger or equal than 0 and not undefined`);
            }
            // Kiem tra healthStatus
            if (![enums_1.HealthStatus.Healthy, enums_1.HealthStatus.Quarantined, enums_1.HealthStatus.Sick].includes(dto.healthStatus) || dto.healthStatus === undefined) {
                throw Error(`The healthStatus of animal ${dto.id} was invalid, must be 'Healthy', 'Quarantined' or 'Sick'`);
            }
            // Kiem tra enclosureID
            if (rows1.length === 0) {
                throw Error(`Enclosure has id ${dto.enclosureId} was not found!`);
            }
            // Kiem tra createAt
            if (dto.createAt === undefined) {
                throw Error(`Invalid createAt, must not undefined and smaller or equal than upateAt!`);
            }
            // Kiem tra updateAt
            if (dto.updateAt === undefined) {
                throw Error(`Invalid updateAt, must not undefined and larger or equal than createAt!`);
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
    async update(id, dto, role) {
        // Kiem tra role
        if (role !== "Manager") {
            throw Error("Only manager can update animals!");
        }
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
            if (typeof dto.name === "string" && dto.name.length <= 100 && dto.name !== undefined) {
                setClauses.push('name = ?');
                values.push(dto.name);
            }
            // Kiem tra age
            if (typeof dto.age === "number" && dto.age !== undefined && dto.age >= 0) {
                setClauses.push('age = ?');
                values.push(dto.age);
            }
            // Kiem tra species
            if (typeof dto.species === "string" && dto.species.length <= 100 && dto.species !== undefined) {
                setClauses.push('species = ?');
                values.push(dto.species);
            }
            // Kiem tra gender
            if (dto.gender !== undefined) {
                if (![enums_1.Gender.Female, enums_1.Gender.Male].includes(dto.gender)) {
                    throw new Error(`Invalid gender: ${dto.gender}`);
                }
                setClauses.push('gender = ?');
                values.push(dto.gender);
            }
            // Kiem tra weight
            if (typeof dto.weight === "number" && dto.weight !== undefined && dto.weight >= 0) {
                setClauses.push('weight = ?');
                values.push(dto.weight);
            }
            // Kiem tra healthStatus
            if (dto.healthStatus !== undefined) {
                if (![enums_1.HealthStatus.Healthy, enums_1.HealthStatus.Quarantined, enums_1.HealthStatus.Sick].includes(dto.healthStatus)) {
                    throw new Error(`Invalid healthStatus: ${dto.healthStatus}`);
                }
                setClauses.push('healthStatus = ?');
                values.push(dto.healthStatus);
            }
            // Kiem tra enclosureId
            if (rows2.length > 0) {
                setClauses.push('enclosureId = ?');
                values.push(dto.enclosureId);
            }
            // Kiem tra createAt
            if (dto.createAt !== undefined) {
                setClauses.push('createAt = ?');
                values.push(dto.createAt);
            }
            // Kiem tra updateAt
            if (dto.updateAt !== undefined) {
                setClauses.push('updateAt = ?');
                values.push(dto.updateAt);
            }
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
    async delete(id, role) {
        // Kiem tra role
        if (role != "Manager") {
            throw Error("Only manager can delete animals!");
        }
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
