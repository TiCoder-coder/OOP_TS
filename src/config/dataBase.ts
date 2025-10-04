import mysql2 from "mysql2/promise";


// Thong tin cua mysql de ket noi server
const pool = mysql2.createPool({
    host: 'localhost',
    user: 'root',
    password: 'Nhat@16122006',
    database: 'zoo_management',
    waitForConnections: true,
    connectionLimit: 10,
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

            if (i === retries - 1) {throw err;}
            
            await new Promise(resolve => setTimeout(resolve, 2000)); // Dung lai 2s truoc khi out 
        }
    }
}

// Goi lai ham luon de su dung
testConnection().catch(err => {
    console.error('Failed to connect to MySQL after retries:', err);
    process.exit(1);
});

export default pool;