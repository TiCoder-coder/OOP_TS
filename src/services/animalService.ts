// TANG SERVICE CHO ANIMAL DUNG DE XU LI CRUD CHO animal --- HAM NAY SE XAC NHAN TAT CA THONG TIN VA LUU VAO DATABASE


import { CreateAnimalDto } from "../dtos/animal/createAnimalDto";
import { UpdateAnimalDto } from "../dtos/animal/updateAnimalDto";
import pool from "../config/dataBase";

export class AnimalService {

	// CREATE mot animal
	async create(dto: CreateAnimalDto) {

		const connection = await pool.getConnection();																			// Ket noi voi dataBase
		try {

			// Kiem tra animal da ton tai hay chua --- neu ton tai -> false
			const [existAnimal] = await connection.query("SELECT id FROM animals WHERE id = ?", [dto.id]);
			if ((existAnimal as any[]).length > 0) {
				return { success: false, message: `Animal ID ${dto.id} already exists` };
			}

			// Kiem tra enclosure (chuong) co ton tai khong -> neu ton tai -> true (neu ton tai thi moi co the nhot dong vat vao)
			const [existEnclosure] = await connection.query( "SELECT idEnclosure FROM enclosures WHERE idEnclosure = ?", [dto.enclosureId] );
			if ((existEnclosure as any[]).length === 0) {
				return { success: false, message: `Enclosure ID ${dto.enclosureId} not found` };
			}

			// Insert cac thong tin cua animal moi vao database sau khi da xac nhan
			await connection.query(
				"INSERT INTO animals (id, name, age, species, gender, weight, healthStatus, enclosureId, createAt, updateAt) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
				[ dto.id, dto.name, dto.age, dto.species, dto.gender, dto.weight, dto.healthStatus, dto.enclosureId, new Date(), new Date(), ]);


			return { success: true, data: dto };																			// In ra thong tin cua animal vua moi khoi tao
		} catch (error) {
			throw new Error("Error in AnimalService.create:" + error);
		} finally {
			connection.release();
		}
	}


	// REVIEW: lay thong tin cua animal
	async review() {

		const connection = await pool.getConnection();																	// Ket noi voi database
		try {

			// Lay tat ca cac thong tin ve animal va in ra
			const [rows] = await connection.query("SELECT * FROM animals");
			return rows as any[];
		} catch (error) {
			throw new Error("Error in AnimalService.review:" + error);
		} finally {
			connection.release();
		}
	}


	// UPDATE: dung de cap nhap thong tin cau animal
	async update(id: string, dto: UpdateAnimalDto) {
		const connection = await pool.getConnection();
		try {

			// Kiem tra animal do co duoc luu trong database hay chua --- neu khong co -> false
			const [rows] = await connection.query("SELECT id FROM animals WHERE id = ?", [id]);
			if ((rows as any[]).length === 0) return { success: false, message: "Animal not found" };

			// Kiem tra enclosure muon update cho dong vat moi co ton tai hay khong --- neu ton tai -> true
			const [enclosureRows] = await connection.query( "SELECT idEnclosure FROM enclosures WHERE idEnclosure = ?", [dto.enclosureId] );

			// Tao ra 2 set de luu tru thong tin trong luc validate
			const setClauses: string[] = [];								// Luu key
			const values: any[] = [];									   // Luu value

			// Kiem tra name
			if (dto.name) { setClauses.push("name = ?"); values.push(dto.name); }

			// Kiem tra age
			if (dto.age) { setClauses.push("age = ?"); values.push(dto.age); }

			// Kiem tra species
			if (dto.species) { setClauses.push("species = ?"); values.push(dto.species); }

			// Kiem tra gender
			if (dto.gender) { setClauses.push("gender = ?"); values.push(dto.gender); }

			// Kiem tra weight
			if (dto.weight) { setClauses.push("weight = ?"); values.push(dto.weight); }

			// Kiem tra healthStatus
			if (dto.healthStatus) { setClauses.push("healthStatus = ?"); values.push(dto.healthStatus); }

			// Kiem tra enclosure
			if ((enclosureRows as any[]).length > 0) { setClauses.push("enclosureId = ?"); values.push(dto.enclosureId); }

			// Cap nhap lai update Date
			setClauses.push("updateAt = ?");
			values.push(new Date());


			// KIEM TRA TAP KEY CO GIA TRI CAN UPDATE KHONG
			if (setClauses.length === 0) return { success: false, message: "No fields to update" };

			values.push(id);
			await connection.query(`UPDATE animals SET ${setClauses.join(", ")} WHERE id = ?`, values);

			return { success: true, id, updatedFields: dto };
		} catch (error) {
			throw new Error("Error in AnimalService.update:" + error);
		} finally {
			connection.release();
		}
	}


	// DELETE: dung de xoa mot animal
	async delete(id: string) {
		const connection = await pool.getConnection();
		try {

			// Kiem tra xem animal do co ton tai trong database khong
			const [rows] = await connection.query("SELECT * FROM animals WHERE id = ?", [id]);
			if ((rows as any[]).length === 0) return { success: false, message: "Animal not found" };

			// Neu ton tai animal thi xoa va tra ve message true
			await connection.query("DELETE FROM animals WHERE id = ?", [id]);
			return { success: true, message: `Deleted animal with id ${id}` };
		} catch (error) {
			throw new Error("Error in AnimalService.delete:" + error);
		} finally {
			connection.release();
		}
	}
}
