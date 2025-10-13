// TANG SERVICE CHO enclosure DUNG DE XU LI CRUD CHO enclosure --- HAM NAY SE XAC NHAN TAT CA THONG TIN VA LUU VAO DATABASE


import { CreateEnclosureDto } from "../dtos/enclosure/createEnclosureDto";
import { UpdateEnclosureDto } from "../dtos/enclosure/updateEnclosureDto";
import pool from "../config/dataBase";

export class EnclosureService {


	// CREATE: dung de tao ra mot enclosure 
	async create(dto: CreateEnclosureDto) {
		const connection = await pool.getConnection();
		try {

			const [exists] = await connection.query( "SELECT idEnclosure FROM enclosures WHERE idEnclosure = ?", [dto.idEnclosure] );

			if ((exists as any[]).length > 0) {
				return { success: false, message: `Enclosure ID ${dto.idEnclosure} already exists` };
			}

			await connection.query(
				"INSERT INTO enclosures (idEnclosure, nameEnclosure, areaSize, climate, capacity) VALUES (?, ?, ?, ?, ?)",
				[dto.idEnclosure, dto.nameEnclosure, dto.areaSize, dto.climate, dto.capacity]
			);

			return { success: true, data: dto };
		} catch (error) {
			throw new Error("Error in EnclosureService.create:" + error);
		} finally {
			connection.release();
		}
	}

	// REVIEW: dung de lay thong tin cho enclosure
	async review() {
		const connection = await pool.getConnection();
		try {
			const [rows] = await connection.query("SELECT * FROM enclosures");
			return rows as any[];
		} catch (error) {
			throw new Error("Error in EnclosureService.review:" + error);
		} finally {
			connection.release();
		}
	}

	// UPDATE: dung de cap nhap thong tin cho enclosure
	async update(id: string, dto: UpdateEnclosureDto) {
		const connection = await pool.getConnection();
		try {
			const [rows] = await connection.query("SELECT * FROM enclosures WHERE idEnclosure = ?", [id]);
			if ((rows as any[]).length === 0) return null;

			const setClauses: string[] = [];
			const values: any[] = [];

			if (dto.nameEnclosure) { setClauses.push("nameEnclosure = ?"); values.push(dto.nameEnclosure); }
			if (dto.areaSize) { setClauses.push("areaSize = ?"); values.push(dto.areaSize); }
			if (dto.climate) { setClauses.push("climate = ?"); values.push(dto.climate); }
			if (dto.capacity) { setClauses.push("capacity = ?"); values.push(dto.capacity); }

			if (setClauses.length === 0) return null;

			values.push(id);
			await connection.query(`UPDATE enclosures SET ${setClauses.join(", ")} WHERE idEnclosure = ?`, values);

			return { success: true, id, ...dto };
		} catch (error) {
			throw new Error("Error in EnclosureService.update:" + error);
		} finally {
			connection.release();
		}
	}

	// DELETE: dung de xoa thong tin cua enclosure
	async delete(id: string) {
		const connection = await pool.getConnection();
		try {
			const [rows] = await connection.query("SELECT * FROM enclosures WHERE idEnclosure = ?", [id]);
			if ((rows as any[]).length === 0) return { success: false, message: "Not found" };

			await connection.query("DELETE FROM enclosures WHERE idEnclosure = ?", [id]);
			return { success: true, message: `Deleted enclosure with id ${id}` };
		} catch (error) {
			throw new Error("Error in EnclosureService.delete:" + error);
		} finally {
			connection.release();
		}
	}
}
