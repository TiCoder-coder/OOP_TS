import {CreateEnclosureDto} from "../dtos/enclosure/createEnclosureDto"
import { UpdateEnclosureDto } from "../dtos/enclosure/updateEnclosureDto";
import { Climate } from "../enums/enums";
import pool from '../config/dataBase'


export class EnclosureService {

    // HAM DUNG DE TAO RA MOT ENCLOSURE (CHI CO MANAGER MOI DUOC CREATE)

    async create(dto: CreateEnclosureDto, role?: string) {
        if (role !== "Manager") {
            throw Error("Only manager can create enclosure!");
        }

        const connection = await pool.getConnection();
        try {

            // Kiem tra enclosure da ton tai hay chua
            const [rows] = await connection.query('SELECT idEnclosure FROM enclosures WHERE idEnclosure = ?', [dto.idEnclosure]);

            if ((rows as any[]).length > 0){
                throw Error(`Enclosure has id ${dto.idEnclosure} was exists!`);
            }

            // Kiem tra name
            if (typeof dto.nameEnclosure !== "string" || dto.nameEnclosure.length > 100 || dto.nameEnclosure === undefined) {
                throw Error (`NameEnclosire ${dto.nameEnclosure} is InValid, must be string, length smaller or equal than 100 and not undefined`)
            }

            // Kiem tra areaSize
            if (typeof dto.areaSize !== "string" || dto.areaSize.length > 50 || dto.areaSize === undefined) {
                throw Error(`Enclosure areaSize of id ${dto.idEnclosure} was invalid, must be string, length smaller or equal than 50 and not undefined!`);
            }

            // Kiem tra climate
            if (![Climate.Aquatic, Climate.Desert, Climate.Temperate, Climate.Tropical].includes(dto.climate) || dto.climate === undefined) {
                throw Error(`Enclosure climate of id ${dto.idEnclosure} was invalid!, must be (Aquatic, Desert, Temperate, Tropical) and not undefined`);
            }

            // Kiem tra capacity
            if (typeof dto.capacity !== "number" || dto.capacity === undefined || dto.capacity < 0) {
                throw Error(`Enclosure capacity of id ${dto.idEnclosure} was invalid, must be number, not undefined and better or equal than 0!`);
            }

            // Sau khi kiem tra neu dung -> them mot enclosure vao
            await connection.query(
                'INSERT INTO enclosures (idEnclosure, nameEnclosure, areaSize, climate, capacity) VALUES (?, ?, ?, ?, ?)',
                [dto.idEnclosure, dto.nameEnclosure, dto.areaSize, dto.climate, dto.capacity]
            );

            return ({
                idEnclosure: dto.idEnclosure,
                nameEnclosure: dto.nameEnclosure,
                areaSize: dto.areaSize,
                climate: dto.climate,
                capacity: dto.capacity
            });
        } finally {
            connection.release();
        }
    }

    // HAM DUNG DE XUAT THONG TIN CUA ENCLOSURE 

    async review() {

        const connection = await pool.getConnection();

        try {

            const [rows] = await connection.query('SELECT * FROM enclosures');
            for (let i = 0; i < Number((rows as any).length > 0); i++){
                console.log(rows)
            }

        } finally {

            connection.release();
        }
    }

    // HAM DUNG DE UPDATE THONG TIN CUA ENCLOSURE (CHI CO MANAGER MOI DUOC UPDATE)

    async update(id: string, dto: UpdateEnclosureDto, role?: string) {
        if (role !== "Manager") {throw Error("Only manager can update enclosures!");}

        const connection = await pool.getConnection();
        try {

            // Kiem tra enclosreu do co ton tai khong de update
            const [rows] = await connection.query('SELECT * FROM enclosures WHERE idEnclosure = ?', [id]);
            if ((rows as any[]).length === 0) {return null;}

            // Tao ra 2 mang dung de luu thong tin
            const setClauses: string[] = [];
            const values: any[] = [];

            // Kiem tra nameEnclosure
            if (typeof dto.nameEnclosure === "string" && dto.nameEnclosure.length <= 100 && dto.nameEnclosure !== undefined) {
                setClauses.push('nameEnclosure = ?');
                values.push(dto.nameEnclosure);
            }

            // Kiem tra areaSize
            if (typeof dto.areaSize === "string"  && dto.areaSize.length <= 50 && dto.areaSize !== undefined) {
                setClauses.push('areaSize = ?');
                values.push(dto.areaSize);
            }

            // Kiem tra climate
            if (dto.climate !== undefined) {
                if ([Climate.Aquatic, Climate.Desert, Climate.Temperate, Climate.Tropical].includes(dto.climate)){
                    setClauses.push('climate = ?');
                    values.push(dto.climate);
                }
            }

            // Kiem tra capacity
            if (typeof dto.capacity === "number" && dto.capacity !== undefined && dto.capacity >= 0) {
                setClauses.push('capacity = ?');
                values.push(dto.capacity);
            }

            // Neu kiem tra ma khong co thong tin nao dung -> return null
            if (setClauses.length === 0){return null;}

            values.push(id);
            await connection.query(`UPDATE enclosures SET ${setClauses.join(', ')} WHERE idEnclosure = ?`, values);
            
            return ({
                idEnclosure: dto.idEnclosure,
                nameEnclosure: dto.nameEnclosure,
                areaSize: dto.areaSize,
                climate: dto.climate,
                capacity: dto.capacity
            });
        } finally {
            connection.release();
        }
    }

    // HAM DUNG DE DELETE MOT ENCLOSURE (CHI CO MANAGER MOI DUOC DELETE)

    async delete(id: string, role?: string) {

        if (role !== "Manager") throw new Error("Only manager can delete enclosures!");

        const connection = await pool.getConnection();
        try {
            
            const [rows] = await connection.query('SELECT * FROM enclosures WHERE idEnclosure = ?', [id]);
            if ((rows as any[]).length === 0) return false;

            await connection.query('DELETE FROM enclosures WHERE idEnclosure = ?', [id]);
            return true;
        } finally {
        connection.release();
        }
    }
}