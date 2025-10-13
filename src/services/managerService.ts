// TANG SERVICE CHO ANIMAL DUNG DE XU LI CRUD CHO animal --- HAM NAY SE XAC NHAN TAT CA THONG TIN VA LUU VAO DATABASE


import { updateManagerDto } from "../dtos/manager/updateManagerDto";
import { CreateManagerDto } from "../dtos/manager/createManagerDto";
import pool from "../config/dataBase";
import bcrypt from "bcryptjs";
import { Pool } from "mysql2/promise";
export class ManagerService {

	private pool: Pool = pool;
	// CREATE: tao ra mot manager moi
	async create(dto: CreateManagerDto) {

		const connection = await pool.getConnection();

		try {

			// Kiem tra userName co ton tai hay chua --- neu ton tai -> false
			const [userNameRows] = await connection.query( "SELECT userName FROM managers WHERE userName = ?", [dto.userName] );

			if ((userNameRows as any[]).length > 0) {
				throw new Error(`User name ${dto.userName} already exists!`);
			}

			//  Kiem tra id moi co ton tai hay chua
			const [idRows] = await connection.query( "SELECT id FROM managers WHERE id = ?", [dto.id]);


			if ((idRows as any[]).length > 0) {
				throw new Error(`Manager with id ${dto.id} already exists!`);
			}

			// Hash password truoc khi luu vao database
			const salt = await bcrypt.genSalt(10);
			const passwordHash = await bcrypt.hash(dto.password, salt);

			// Tạo manager moi
			await connection.query(
				"INSERT INTO managers (id, name, userName, password, role) VALUES (?, ?, ?, ?, ?)",
				[dto.id, dto.name, dto.userName, passwordHash, dto.role]
			);

			return {
				id: dto.id,
				name: dto.name,
				userName: dto.userName,
				role: dto.role,
			};
		} finally {
			connection.release();
		}
	}

	// REVIEW: lay thong tin cua manager --- chi cho lay id, name, userName, role
	async review() {
		const connection = await pool.getConnection();
		try {
			const [rows] = await connection.query("SELECT id, name, userName, role FROM managers");
			return rows as any[];
		} finally {
			connection.release();
		}
	}

	// UPDATE: cap nhap thong tin cho manager 
	async update(id: string, dto: updateManagerDto) {

		const connection = await pool.getConnection();
		try {
			// Kiem tra manager co ton tai khong de xoa
			const [rows] = await connection.query( "SELECT * FROM managers WHERE id = ?", [id]);

			if ((rows as any[]).length === 0) {return null;}

			const setClauses: string[] = [];
			const values: any[] = [];

			if (dto.userName) {
				setClauses.push("userName = ?");
				values.push(dto.userName);
			}

			if (dto.password) {
				// Hash password truoc khi cap nhap
				const salt = await bcrypt.genSalt(10);
				const passwordHash = await bcrypt.hash(dto.password, salt);
				setClauses.push("password = ?");
				values.push(passwordHash);
			}

			if (dto.name) {
				setClauses.push("name = ?");
				values.push(dto.name);
			}

			if (dto.role) {
				setClauses.push("role = ?");
				values.push(dto.role);
			}

			if (setClauses.length === 0) return null;

			values.push(id);
			await connection.query(
				`UPDATE managers SET ${setClauses.join(", ")} WHERE id = ?`,
				values
			);

			return {
				id,
				name: dto.name,
				userName: dto.userName,
				role: dto.role,
			};
		} finally {
			connection.release();
		}
	}

	// DELETE: xoa mot manager
	async delete(id: string) {
		const connection = await pool.getConnection();
		try {
			const [rows] = await connection.query( "SELECT * FROM managers WHERE id = ?", [id]);
			
			if ((rows as any[]).length === 0) {return false;}

			await connection.query("DELETE FROM managers WHERE id = ?", [id]);
			return true;
		} finally {
			connection.release();
		}
	}
	
	// Lay thong tin cua manager theo userName
	async getUserName(userName: string) {
		const connection = await pool.getConnection();
		try {
			const [rows] = await connection.query( "SELECT * FROM managers WHERE userName = ?", [userName]);
	
			if ((rows as any[]).length === 0) {return null;}
			return (rows as any[])[0];
		} finally {
			connection.release();
		}
	}

	// LOGIN: HAM DUNG DE LOGIN CHO MANAGE RVA STAFF
	// async authenticate(userName: string, password: string): Promise <any> {
	// 	const connection = await pool.getConnection();
	// 	try {
	// 		const [rows] = await connection.query( "SELECT id, name, userName, role FROM managers WHERE userName = ? AND password = ?", [userName, password]);

	// 		if ((rows as any[]).length === 0) {return null;}
	// 		const manager = (rows as any[])[0];

	// 		// So sanh password
	// 		const isMatch = await bcrypt.compare(password, manager.password);
	// 		if (!isMatch){ return null;}

	// 		return {
	// 			id: manager.id,
	// 			userName: manager.userName,
	// 			role: manager.role,
	// 		};
	// 	} finally {
	// 	connection.release();
	// 	}
	// }
	async authenticate(userName: string, password: string): Promise<any> {
		const connection = await this.pool.getConnection();
		try{
			const [rows] = await connection.query("SELECT id, name, userName, password, role FROM managers WHERE userName = ?", [userName]);
			const managers = rows as any[];
			if (managers.length === 0) {return null;}
			const manager = managers[0];

			const isMatch = await bcrypt.compare(password, manager.password);
			if(!isMatch) {return null;}

			return {
				id: manager.id,
				name: manager.name,
				userName: manager.userName,
				role: manager.role
			}
		} finally{
			connection.release();
		}
	}
}
