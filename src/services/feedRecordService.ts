// TANG SERVICE CHO ANIMAL DUNG DE XU LI CRUD CHO animal --- HAM NAY SE XAC NHAN TAT CA THONG TIN VA LUU VAO DATABASE


import { CreateFeedRecordDto } from "../dtos/feedRecord/createFeedRecordDto";
import { UpdateFeedRecordDto } from "../dtos/feedRecord/updateFeedRecordDto";
import pool from "../config/dataBase";

export class FeedRecordService {

	// CREATE: dung de tao feedRecord (bao cao cho an) 
	async create(dto: CreateFeedRecordDto) {

		const connection = await pool.getConnection();

		try {
			// Kiem tra idFeedRecord trung co bi trung khong 
			const [feedRows] = await connection.query( "SELECT idFeedRecord FROM feed_records WHERE idFeedRecord = ?", [dto.idFeedRecord] );
			if ((feedRows as any[]).length > 0) {
				throw new Error(`FeedRecord with id ${dto.idFeedRecord} already exists!`);
			}

			// Kiem tra food ma bao cao co ton tai khong
			const [foodRows] = await connection.query( "SELECT idFood FROM foods WHERE idFood = ?", [dto.foodId] );
			if ((foodRows as any[]).length === 0) {
				throw new Error(`Food id ${dto.foodId} not found!`);
			}

			// Kiem tra Animal muon tao bao cao co ton tai khong 
			const [animalRows] = await connection.query( "SELECT id FROM animals WHERE id = ?", [dto.animalIdFeedRecord] );
			if ((animalRows as any[]).length === 0) {
				throw new Error(`Animal id ${dto.animalIdFeedRecord} not found!`);
			}


			// Tao feedRecord
			await connection.query(
				"INSERT INTO feed_records (idFeedRecord, animalIdFeedRecord, foodId, quantity, feedAt) VALUES (?, ?, ?, ?, ?)",
				[dto.idFeedRecord, dto.animalIdFeedRecord, dto.foodId, dto.quantity, new Date()]
			);

			// Tra ve bao cao
			return { success: true, data: dto };
		} catch (error) {
			throw new Error("Error in FeedRecordService.create:" + error);
		} finally {
			connection.release();
		}
	}

	// REVIEW: dung de lay thong tin cua feedRecord
	async review() {
		const connection = await pool.getConnection();
		try {
			const [rows] = await connection.query("SELECT * FROM feed_records");
			return rows as any[];
		} catch (error) {
			throw new Error("Error in FeedRecordService.review:" + error);
		} finally {
			connection.release();
		}
	}

	// UPDATE: dung de cap nhap thong tin cua bao cao
	async update(id: string, dto: UpdateFeedRecordDto) {
		const connection = await pool.getConnection();
		try {
			// Kiem tra FeedRecord co ton tai khong
			const [recordRows] = await connection.query( "SELECT idFeedRecord FROM feed_records WHERE idFeedRecord = ?", [id] );

			if ((recordRows as any[]).length === 0) return null;

			const setClauses: string[] = [];
			const values: any[] = [];

			// Kiem tra animal co ton tai khong	
			if (dto.animalIdFeedRecord) {
				const [animalRows] = await connection.query( "SELECT id FROM animals WHERE id = ?", [dto.animalIdFeedRecord] );

				if ((animalRows as any[]).length === 0) {
					throw new Error(`Animal id ${dto.animalIdFeedRecord} not found!`);
				}
				setClauses.push("animalIdFeedRecord = ?");
				values.push(dto.animalIdFeedRecord);
			}

			// Kiem tra food co ton tai khong
			if (dto.foodId) {
				const [foodRows] = await connection.query( "SELECT idFood FROM foods WHERE idFood = ?", [dto.foodId] );

				if ((foodRows as any[]).length === 0) {
					throw new Error(`Food id ${dto.foodId} not found!`);
				}
				setClauses.push("foodId = ?");
				values.push(dto.foodId);
			}

			// Quantity
			if (dto.quantity !== undefined) {
				setClauses.push("quantity = ?");
				values.push(dto.quantity);
			}


			if (setClauses.length === 0) return null;

			values.push(id);

			await connection.query( `UPDATE feed_records SET ${setClauses.join(", ")} WHERE idFeedRecord = ?`, values );

			return { success: true, id, updatedFields: dto };
		} catch (error) {
			throw new Error("Error in FeedRecordService.update:" + error);
		} finally {
		connection.release();
		}
	}

	// DELETE: dung de xoa mot bao cao
	async delete(id: string) {
		const connection = await pool.getConnection();
		try {
			const [rows] = await connection.query( "SELECT * FROM feed_records WHERE idFeedRecord = ?", [id] );
			if ((rows as any[]).length === 0) {return false;}

			await connection.query("DELETE FROM feed_records WHERE idFeedRecord = ?", [id]);
			return true;
		} catch (error) {
			throw new Error("Error in FeedRecordService.delete:" + error);
		} finally {
			connection.release();
		}
	}
}
