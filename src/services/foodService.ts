import { CreateFoodDto } from "../dtos/food/createFoodDto";
import { UpdateFoodDto } from "../dtos/food/updateFoodDto";
import { TypeFood } from "../enums/enums";
import pool from "../config/dataBase"

export class FoodService {

	// HAM DUNG DE TAO RA FOOD (CHI CO MANAGER MOI DUOC TAO)

	async create(dto: CreateFoodDto) {

		const connection = await pool.getConnection();

		try {
		
			// Kiem tra idFood do da ton tai hay chua --- Neu ton tai roi -> false
			const [rows] = await connection.query('SELECT idFood FROM foods WHERE idFood = ?', [dto.idFood]);
			if ((rows as any[]).length > 0) {
				throw Error(`Food has id ${dto.idFood} was exists!`);
			}

			// Create
			await connection.query(
				'INSERT INTO foods (idFood, nameFood, typeFood, caloriesPerUnit) VALUES (?, ?, ?, ?)',
				[dto.idFood, dto.nameFood, dto.typeFood, dto.caloriesPerUnit]
			);

			return ({
				idFood: dto.idFood,
				nameFood: dto.nameFood,
				typeFood: dto.typeFood,
				caloriesPerUnit: dto.caloriesPerUnit
			});
		} finally {
			connection.release();
		}
	}

	// HAM DUNG DE REVIEW FOOD

	async review() {
		const connection = await pool.getConnection();

		try {
			const [rows] = await connection.query('SELECT * FROM foods');
			for (let i = 0; i < Number((rows as any).length > 0); i++) { return (rows as any[]); }

		} finally {
			connection.release();
		}
	}

	// HAM DUNG DE UPDATE FOOD (CHI CO MANAGER MOI DUOC UPDATE)

	async update(id: string, dto: UpdateFoodDto) {

		const connection = await pool.getConnection();

		try {
			// Kiem tra id muon update co ton tai khong --- Neu ton tai -> true
			const [rows] = await connection.query('SELECT * FROM foods WHERE idFood = ?', [id]);
			if ((rows as any[]).length === 0) {return null;}

			// Tao ra 2 danh sach dung de luu tru
			const setClauses: string[] = [];
			const values: any[] = [];

			// NameFood
			if (dto.nameFood) { setClauses.push('nameFood = ?'); values.push(dto.nameFood); }

			// TypeFood
			if (dto.typeFood) { setClauses.push('typeFood = ?'); values.push(dto.typeFood); }

			// CaloriesPerUnit
			if (dto.caloriesPerUnit) { setClauses.push('caloriesPerUnit = ?'); values.push(dto.caloriesPerUnit); }

			// Neu khong co du lieu nao thoa man -> return null
			if (setClauses.length === 0) {
				return null;
			}

			values.push(id);
			await connection.query(`UPDATE foods SET ${setClauses.join(', ')} WHERE idFood = ?`, values);
			
			return ({
				idFood: dto.idFood,
				nameFood: dto.nameFood,
				typeFood: dto.typeFood,
				caloriesPerUnit: dto.caloriesPerUnit
			});

		} finally {
			connection.release();
		}
	}

	// HAM DUNG DE DELTE FOOD (CHI CO MANAGER MOI DUOC DELETE)

	async delete(id: string) {

		const connection = await pool.getConnection();

		try {

			// Lay tat ca cac thong tin cua foof delete
			const [rows] = await connection.query('SELECT * FROM foods WHERE idFood = ?', [id]);

			// Neu khong co thong tin -> false
			if ((rows as any[]).length === 0) return false;

			// Neu co thi xoa
			await connection.query('DELETE FROM foods WHERE idFood = ?', [id]);
			return true;

		} finally {
			connection.release();
		}
	}
}