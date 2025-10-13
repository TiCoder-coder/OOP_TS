// TANG SERVICE CHO ANIMAL DUNG DE XU LI CRUD CHO animal --- HAM NAY SE XAC NHAN TAT CA THONG TIN VA LUU VAO DATABASE


import { CreateFoodDto } from "../dtos/food/createFoodDto";
import { UpdateFoodDto } from "../dtos/food/updateFoodDto";
import pool from "../config/dataBase";

export class FoodService {


	// CREATE: tao ra mot food  
	async create(dto: CreateFoodDto) {
		const connection = await pool.getConnection();
		try {

			// Kiem tra idFood co ton tai chua
			const [rows] = await connection.query( "SELECT idFood FROM foods WHERE idFood = ?", [dto.idFood] );
			
			if ((rows as any[]).length > 0) {
				throw new Error(`Food with id ${dto.idFood} already exists!`);
			}

			// Them food moi
			await connection.query(
				"INSERT INTO foods (idFood, nameFood, typeFood, caloriesPerUnit) VALUES (?, ?, ?, ?)",
				[dto.idFood, dto.nameFood, dto.typeFood, dto.caloriesPerUnit]
			);

			return {
				idFood: dto.idFood,
				nameFood: dto.nameFood,
				typeFood: dto.typeFood,
				caloriesPerUnit: dto.caloriesPerUnit,
			};
		} catch (error) {
			throw new Error("Error in FoodService.create:" + error);
		} finally {
			connection.release();
		}
	}

	// REVIEW: lay thong tin cua food
	async review() {
		const connection = await pool.getConnection();
		try {
			const [rows] = await connection.query("SELECT * FROM foods");
			return rows as any[];
		} catch (error) {
			throw new Error("Error in FoodService.review:" + error);
		} finally {
			connection.release();
		}
	}

	// UPDATE: cap nhap thong tin cho food
	async update(id: string, dto: UpdateFoodDto) {
		const connection = await pool.getConnection();
		try {
			// Kiem tra food co ton tai chua
			const [rows] = await connection.query( "SELECT * FROM foods WHERE idFood = ?", [id] );
			if ((rows as any[]).length === 0){ return null;}

			const setClauses: string[] = [];
			const values: any[] = [];


			// Namefood
			if (dto.nameFood) {
				setClauses.push("nameFood = ?");
				values.push(dto.nameFood);
			}


			// Typefood
			if (dto.typeFood) {
				setClauses.push("typeFood = ?");
				values.push(dto.typeFood);
			}

			// Calories
			if (dto.caloriesPerUnit !== undefined) {
				setClauses.push("caloriesPerUnit = ?");
				values.push(dto.caloriesPerUnit);
			}

			if (setClauses.length === 0) return null;

			values.push(id);
			await connection.query(`UPDATE foods SET ${setClauses.join(", ")} WHERE idFood = ?`, values);

			return {
				idFood: id,
				nameFood: dto.nameFood,
				typeFood: dto.typeFood,
				caloriesPerUnit: dto.caloriesPerUnit,
			};
		} catch (error) {
			throw new Error("Error in FoodService.update:" + error);
		} finally {
			connection.release();
		}
	}

	// DELETE: xoa food
	async delete(id: string) {
		const connection = await pool.getConnection();
		try {
			const [rows] = await connection.query( "SELECT * FROM foods WHERE idFood = ?", [id] );

			if ((rows as any[]).length === 0){ return false;}

			await connection.query("DELETE FROM foods WHERE idFood = ?", [id]);
			return true;
		} catch (error) {
			throw new Error("Error in FoodService.delete:" + error);
		} finally {
			connection.release();
		}
	}
}
