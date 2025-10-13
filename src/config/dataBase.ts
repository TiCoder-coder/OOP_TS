// DUNG DE KET NOI VOI DATABASE --- MYSQL (CAC MAT KHAU VA THONG TIN BAO MAT DUOC LUU TRU O .env)

import mysql2 from "mysql2/promise";
import 'dotenv/config'
import dotenv from "dotenv"
import { createPool } from "mysql2/promise";
dotenv.config();                                                                                // Load cac bien moi truong tu dotenv

// Kiem tra env
const required = ["DB_HOST", "DB_USER", "DB_PASSWORD", "DB_NAME"];
for (const k of required){

    // Kiem tra thong tin cua cong va thong tin cua user xem co duoc truy cap su dung khong
    if (!process.env[k]){
        throw new Error (`Missing required env var: ${k}`);
    }
}

//Thong tin cua mysql de ket noi server - Cac thong tin bao mat se duoc luu o .env
const pool = mysql2.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: Number(process.env.DB_CONN_LIMIT),                                         // Gioi han so lan ket noi
    queueLimit: 0
});

// Ham dung de test ket noi voi database
async function testConnection(retries = 3) {
    
    // Thu ket noi voi dataBase 3 lan neu khong duoc thi ngung 2s roi out (de xem co phan hoi gi khong)
    for (let i = 0; i < retries; i++) {
        try {
            // Kiem tra connect
            const connection = await pool.getConnection();

            // Release neu thanh cong
            console.log('MySQL Connected Successfully!');
            connection.release();
            return;

        } catch (err) {
            
            console.error(`Connection attempt ${i+1} failed: `, err);

            if (i === retries - 1) {throw err;}                                                     // Giam so lan thu xuong 1(toi da duoc 3 lan)       
            
            await new Promise(resolve => setTimeout(resolve, 2000));                              // Dung lai 2s truoc khi out 
        }
    }
}

// Goi lai ham luon de su dung
testConnection().catch(err => {
    console.error('Failed to connect to MySQL after retries:', err);
    process.exit(1);
});

export default pool;