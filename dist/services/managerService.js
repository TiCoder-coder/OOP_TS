"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ManagerService = void 0;
const dataBase_1 = __importDefault(require("../config/dataBase"));
class ManagerService {
    // HAM DUNG DE TAO RA MOT MANAGER (CHI CO MANAGER MOI DUOC TAO)
    async create(dto, role) {
        if (role !== "Manager")
            throw Error("Only manager can create manager!");
        const connection = await dataBase_1.default.getConnection();
        try {
            // Kiem tra id co ton tai chua --- Neu ton tai -> false
            const [rows] = await connection.query('SELECT id FROM managers WHERE id = ?', [dto.id]);
            if (rows.length > 0) {
                throw Error(`Manager with id ${dto.id} already exists!`);
            }
            // Kiem tra name
            if (typeof dto.name !== "string" || dto.name === undefined) {
                throw Error(`The name ${dto.name} of manager was invalid, must string and not undefined!`);
            }
            // Create
            await connection.query('INSERT INTO managers (id, name, role) VALUES (?, ?, ?)', [dto.id, dto.name, dto.role]);
            return ({
                id: dto.id,
                name: dto.name,
                role: dto.role
            });
        }
        finally {
            connection.release();
        }
    }
    // HAM DUNG DE REVIRE THONG TIN MANAGER
    async review() {
        const connection = await dataBase_1.default.getConnection();
        try {
            const [rows] = await connection.query('SELECT * FROM managers');
            for (let i = 0; i < Number(rows.length > 0); i++) {
                console.log(rows);
            }
        }
        finally {
            connection.release();
        }
    }
    // HAM DUNG DE UPDATE THONG TIN CUA MANAGER (CHI CO MANAGER MOI DUOC UPDATE)
    async update(id, dto, role) {
        // Kiem tra role
        if (role !== "Manager")
            throw Error("Only manager can update manager!");
        const connection = await dataBase_1.default.getConnection();
        try {
            // Kiem tra id muon update co ton tai khong --- Neu ton tai -> true
            const [rows] = await connection.query('SELECT * FROM managers WHERE id = ?', [id]);
            if (rows.length === 0) {
                return null;
            }
            // Tao ra 2 danh sach de luu tru thong tin
            const setClauses = [];
            const values = [];
            // Kiem tra name
            if (typeof dto.name === "string" && dto.name !== undefined) {
                setClauses.push('name = ?');
                values.push(dto.name);
            }
            if (setClauses.length === 0) {
                return null;
            }
            values.push(id);
            await connection.query(`UPDATE managers SET ${setClauses.join(', ')} WHERE id = ?`, values);
            return ({
                id: dto.id,
                name: dto.name,
                role: dto.role
            });
        }
        finally {
            connection.release();
        }
    }
    // HAM DUNG DE DELETE MOT MANAGER (CHI CO MANAGER MOI SU DUNG DUOC)
    async delete(id, role) {
        // Kiem tra role
        if (role !== "Manager")
            throw Error("Only manager can delete manager!");
        const connection = await dataBase_1.default.getConnection();
        try {
            // Kiem tra xem manager muon xoa co ton tai khong 
            const [rows] = await connection.query('SELECT * FROM managers WHERE id = ?', [id]);
            if (rows.length === 0)
                return false;
            await connection.query('DELETE FROM managers WHERE id = ?', [id]);
            return true;
        }
        finally {
            connection.release();
        }
    }
    // HAM DUNG DE ADD MOT STAFF (CHI CO MANAGER MOI DUOC ADD)
    async addStaff(staff, role) {
        // Kiem tra role
        if (role !== "Manager")
            throw new Error("Only manager can add staff!");
        const connection = await dataBase_1.default.getConnection();
        try {
            // Kiem tra id staff muon them da ton tai hay chua --- Neu ton tai -> false
            const [rows] = await connection.query('SELECT id FROM staffs WHERE id = ?', [staff.id]);
            if (rows.length > 0)
                throw Error(`Staff with id ${staff.id} already exists!`);
            // Insert
            await connection.query('INSERT INTO staffs (id, name) VALUES (?, ?)', [staff.id, staff.name]);
            return staff;
        }
        finally {
            connection.release();
        }
    }
    // HAM DUNG DE DELETE STAFF (CHI CO MANAGER MOI DUOC DELETE)
    async deleteStaff(staffId, role) {
        // Kiem tra role
        if (role !== "Manager")
            throw Error("Only manager can delete staff!");
        const connection = await dataBase_1.default.getConnection();
        try {
            // Kiem tra id muon xoa co ton tai khong
            const [rows] = await connection.query('SELECT * FROM staffs WHERE id = ?', [staffId]);
            if (rows.length === 0) {
                return false;
            }
            // Delete
            await connection.query('DELETE FROM staffs WHERE id = ?', [staffId]);
            return true;
        }
        finally {
            connection.release();
        }
    }
    // HAM DUNG DE ADD MOT ENCLOSURE (CHI CO MANAGER MOI DUOC ADD)
    async addEnclosure(enclosure, role) {
        // Kiem tra role
        if (role !== "Manager")
            throw Error("Only manager can add enclosure!");
        const connection = await dataBase_1.default.getConnection();
        try {
            // Kiem tra idEnclosure do co ton tai hay chua --- Neu ton tai -> False
            const [rows] = await connection.query('SELECT idEnclosure FROM enclosures WHERE idEnclosure = ?', [enclosure.idEnclosure]);
            if (rows.length > 0)
                throw Error(`Enclosure with id ${enclosure.idEnclosure} already exists!`);
            await connection.query('INSERT INTO enclosures (idEnclosure, nameEnclosure, areaSize, climate, capacity) VALUES (?, ?, ?, ?, ?)', [enclosure.idEnclosure, enclosure.nameEnclosure, enclosure.areaSize, enclosure.climate, enclosure.capacity]);
            return ({
                idEnclosure: enclosure.idEnclosre,
                nameEnclosure: enclosure.nameEnclosure,
                areaSize: enclosure.areaSize,
                climate: enclosure.climate,
                capacity: enclosure.capacity
            });
        }
        finally {
            connection.release();
        }
    }
    // HAM DUNG DE DELETE ENCLOSURE (CHI CO MANAGER MOI DUOC DELETE)
    async deleteEnclosure(enclosureId, role) {
        //Kiem tra role
        if (role !== "Manager")
            throw Error("Only manager can delete enclosure!");
        const connection = await dataBase_1.default.getConnection();
        try {
            // Kiem tra encloure muon xoa co ton tai khong
            const [rows] = await connection.query('SELECT * FROM enclosures WHERE idEnclosure = ?', [enclosureId]);
            if (rows.length === 0) {
                return false;
            }
            //Delete
            await connection.query('DELETE FROM enclosures WHERE idEnclosure = ?', [enclosureId]);
            return true;
        }
        finally {
            connection.release();
        }
    }
    // HAM DUNG DE ADD ANIMAL (CHI CO MANAGER MOI DUOC ADD)
    async addAnimal(animal, role) {
        // Kiem tra role
        if (role !== "Manager")
            throw Error("Only manager can add animal!");
        const connection = await dataBase_1.default.getConnection();
        try {
            // Kiem tra id animals da ton tai hay chua --- Neu ton tai -> false
            const [rows] = await connection.query('SELECT id FROM animals WHERE id = ?', [animal.id]);
            if (rows.length > 0)
                throw Error(`Animal with id ${animal.id} already exists!`);
            await connection.query('INSERT INTO animals (id, name, age, species, gender, weight, healthStatus, enclosureId, createAt, updateAt) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)', [animal.id, animal.name, animal.age, animal.species, animal.gender, animal.weight, animal.healthStatus, animal.enclosureId, animal.createAt, animal.updateAt]);
            return ({
                id: animal.id,
                name: animal.name,
                species: animal.species,
                gender: animal.gender,
                weight: animal.weight,
                healthStatus: animal.healthStatus,
                enclosureId: animal.enclosureId,
                createAt: animal.createAt,
                updateAt: animal.updateAt
            });
        }
        finally {
            connection.release();
        }
    }
    // HAM DUNG DE DELETE ANIMAL (CHI CO MANAGER MOI DUOC DELETE)
    async deleteAnimal(animalId, role) {
        //Kiem tra role
        if (role !== "Manager")
            throw Error("Only manager can delete animal!");
        const connection = await dataBase_1.default.getConnection();
        try {
            // Kiem tra id co ton tai hay khong
            const [rows] = await connection.query('SELECT * FROM animals WHERE id = ?', [animalId]);
            if (rows.length === 0) {
                return false;
            }
            // Delete
            await connection.query('DELETE FROM animals WHERE id = ?', [animalId]);
            return true;
        }
        finally {
            connection.release();
        }
    }
    // HAM DUNG DE ADD FOOD (CHI CO MANAGER MOI DUOC ADD)
    async addFood(food, role) {
        // Kiem tra role
        if (role !== "Manager")
            throw Error("Only manager can add food!");
        const connection = await dataBase_1.default.getConnection();
        try {
            // Kiem tra idFood da ton tai hay chua --- Neu ton tai -> false
            const [rows] = await connection.query('SELECT idFood FROM foods WHERE idFood = ?', [food.idFood]);
            if (rows.length > 0) {
                throw Error(`Food with id ${food.idFood} already exists!`);
            }
            await connection.query('INSERT INTO foods (idFood, nameFood, typeFood, caloriesPerUnit) VALUES (?, ?, ?, ?)', [food.idFood, food.nameFood, food.typeFood, food.caloriesPerUnit]);
            return ({
                idFood: food.idFood,
                nameFood: food.nameFood,
                typeFood: food.typeFood,
                caliriesPerUnit: food.caloriesPerUnit
            });
        }
        finally {
            connection.release();
        }
    }
    // HAM DUNG DELETE FOOD (CHI CO MANAGER MOI DUOC DELETE)
    async deleteFood(foodId, role) {
        // Kieu tra role
        if (role !== "Manager")
            throw Error("Only manager can delete food!");
        const connection = await dataBase_1.default.getConnection();
        try {
            // Kiem tra xem food co ton tai hay khong de xoa
            const [rows] = await connection.query('SELECT * FROM foods WHERE idFood = ?', [foodId]);
            if (rows.length === 0) {
                return false;
            }
            // Delete
            await connection.query('DELETE FROM foods WHERE idFood = ?', [foodId]);
            return true;
        }
        finally {
            connection.release();
        }
    }
    // HAM DUNG DE DELETE FEEDRECORD (CHI CO MANAGER MOI DUOC DELETE)
    async deleteFeedRecord(feedRecordId, role) {
        // Kiem tra role
        if (role !== "Manager")
            throw new Error("Only manager can delete feed record!");
        const connection = await dataBase_1.default.getConnection();
        try {
            // Kiem tra feedRecord co ton tai khong de xoa
            const [rows] = await connection.query('SELECT * FROM feed_records WHERE idFeedRecord = ?', [feedRecordId]);
            if (rows.length === 0)
                return false;
            //Delete
            await connection.query('DELETE FROM feed_records WHERE idFeedRecord = ?', [feedRecordId]);
            return true;
        }
        finally {
            connection.release();
        }
    }
}
exports.ManagerService = ManagerService;
