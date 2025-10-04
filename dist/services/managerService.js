"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ManagerService = void 0;
const dataBase_1 = __importDefault(require("../config/dataBase"));
const bcryptjs_1 = __importDefault(require("bcryptjs"));
class ManagerService {
    // HAM DUNG DE TAO RA MOT MANAGER (CHI CO MANAGER MOI DUOC TAO)
    async create(dto) {
        const connection = await dataBase_1.default.getConnection();
        try {
            // Kiem tra userName co ton tai khong
            const [userNameRows] = await connection.query('SELECT userName from managers WHERE userName = ?', [dto.userName]);
            if (userNameRows.length > 0) {
                throw Error(`User name ${dto.userName} was existed!`);
            }
            // Kiem tra id ton tai
            const [idRows] = await connection.query('SELECT id FROM managers WHERE id = ?', [dto.id]);
            if (idRows.length > 0) {
                throw new Error(`Manager with id ${dto.id} already exists!`);
            }
            // Hash password
            const salt = await bcryptjs_1.default.genSalt(10);
            const passwordHash = await bcryptjs_1.default.hash(dto.password, 10);
            // Create
            await connection.query('INSERT INTO managers (id, name, userName, password, role) VALUES (?, ?, ?, ?, ?)', [dto.id, dto.name, dto.userName, dto.password, dto.role]);
            return ({
                id: dto.id,
                name: dto.name,
                userName: dto.userName,
                passWord: dto.password,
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
                return rows;
            }
        }
        finally {
            connection.release();
        }
    }
    // HAM DUNG DE UPDATE THONG TIN CUA MANAGER (CHI CO MANAGER MOI DUOC UPDATE)
    async update(id, dto) {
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
            // Kiem tra userName
            if (dto.userName) {
                setClauses.push('username = ?');
                values.push(dto.userName);
            }
            // Kiem tra password
            if (dto.password) {
                const salt = await bcryptjs_1.default.genSalt(10);
                const passwordHash = await bcryptjs_1.default.hash(dto.password, salt);
                setClauses.push('password_hash = ?');
                values.push(passwordHash);
            }
            // Kiem tra name
            if (dto.name) {
                setClauses.push('name = ?');
                values.push(dto.name);
            }
            // Kiem tra role
            if (dto.role) {
                setClauses.push('role = ?');
                values.push(dto.role);
            }
            if (setClauses.length === 0) {
                return null;
            }
            values.push(id);
            await connection.query(`UPDATE managers SET ${setClauses.join(', ')} WHERE id = ?`, values);
            return ({
                id: dto.id,
                name: dto.name,
                userName: dto.userName,
                role: dto.role
            });
        }
        finally {
            connection.release();
        }
    }
    // HAM DUNG DE DELETE MOT MANAGER (CHI CO MANAGER MOI SU DUNG DUOC)
    async delete(id) {
        const connection = await dataBase_1.default.getConnection();
        try {
            // Kiem tra xem manager muon xoa co ton tai khong 
            const [rows] = await connection.query('SELECT * FROM managers WHERE id = ?', [id]);
            if (rows.length === 0) {
                return false;
            }
            await connection.query('DELETE FROM managers WHERE id = ?', [id]);
            return true;
        }
        finally {
            connection.release();
        }
    }
    // Method dung cho login --- check password
    async authenticate(userName, password) {
        const connection = await dataBase_1.default.getConnection();
        try {
            const [rows] = await connection.query("SELECT * FROM managers WHERE userName = ?", [userName]);
            if (rows.length === 0) {
                return null;
            }
            const isMatch = await bcryptjs_1.default.compare(password, rows[0].password);
            // if (!isMatch){ return null; }
            return {
                userName: rows[0].userName,
                role: rows[0].role
            };
        }
        finally {
            connection.release();
        }
    }
    // Method dung de check userName
    async getUserName(userName) {
        const connection = await dataBase_1.default.getConnection();
        try {
            const [rows] = await connection.query("SELECT * FROM managers WHERE userName = ? ", [userName]);
            if (rows.length === 0) {
                return null;
            }
            return rows[0];
        }
        finally {
            connection.release();
        }
    }
}
exports.ManagerService = ManagerService;
