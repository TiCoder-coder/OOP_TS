// HAM DUNG DE HASH PASSWORD TRUOC KHI KHOI DONG SERVER (HAM NAY SE KIEM TRA TAT CA CAC PASSWORD CUA STAFF VA MANAGER DUOC HASH CHUA 
// --- NEU CHUA HASH THI SE HASH)

import pool from "../src/config/dataBase"
import bcrypt from "bcryptjs"

async function migrate() {
    const connection = await pool.getConnection();
    
    try {

        const [rows] = await connection.query("SELECT id, password FROM managers");                                            // chon id va mat khau cua manager (mat khau nay la duoc hash bang file hashExistingPassword.ts)
        for (const r of (rows as any[])) {
            const pwd = r.password;
            if (!pwd){ continue; }                                                                                           // Kiem tra mat khau

            // Kiem tra mat khau co duoc hash  --- MAT KHAU DUOC HASH PHAI LA MOT CHUOI STRING GOM 60 KI TU TRO LEN
            if (typeof pwd === "string" && pwd.length < 60) {
                const hashed = await bcrypt.hash(pwd, 10);                                                                // Hash
                await connection.query("UPDATE managers SET password = ? WHERE id = ?", [hashed, r.id]);                 // Update lai mat khau da hash
                console.log(`Hashed password for id = ${r.id}`);
            } else {
                console.log(`Skip id = ${r.id} (looks hashed)!`);
            }
        }
    } finally {
        connection.release();
    }
}

// Goi ham ra de thuc thi
migrate().then(() => {
    console.log("Migration done");
    process.exit(0);
}).catch((err) => {
    console.log("Migration error", err);
    process.exit(1);
})