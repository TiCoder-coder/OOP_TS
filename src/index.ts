// HAM DUNG DE KHOI DONG SEVER VA CAC PHUONG THUC

import express, { Request, Response, NextFunction } from "express";                                    // Router: dung de dinh nghia duong dan cho ung dung, Request: yeu cau http, Response: dai hien cho phan hoi
import cors from "cors";
import helmet from "helmet"
import morgan from "morgan"
import { ManagerService } from "./services/managerService";
import { CreateManagerDto } from "./dtos/manager/createManagerDto";
import { Role } from "./enums/enums";
import { RegisterRoutes } from "./routes/routes";
// Tich hop Swagger --- DE CHO OTHER KHONG CAN SU DUNG POSTMAN DE TEST API MA CHI CAN TRUY CAP DUONG DAN
import swaggerUi from 'swagger-ui-express';
import * as path from 'path';                                                               // Dung de load file YAML
import * as fs from "fs";                                                                   // Dung de doc file
import "dotenv/config";
import { authMiddleware } from "./middleware/auth";
import "./config/dataBase";
import 'reflect-metadata';
import './controllers/authController';
import './controllers/animalController';
import './controllers/enclosureController';
import './controllers/feedRecordController';
import './controllers/foodController';
import './controllers/managerController';

// LAY CAC THONG TIN VE PORT VA SECERT KEY
const app = express();
const PORT = process.env.PORT || 3000;



app.use(helmet());                                                                   // Bao ve http
app.use(cors());                                                                    // Cho phep frontend truy cap API
app.use(express.json());                                                           // Parse JSON body
app.use(morgan("dev"));

RegisterRoutes(app);


// Test route
app.get('/', (req: Request, res: Response) => {
    res.send('Sever running! Swagger at /api-docs');
});

// SET UP SWAGGER
if (process.env.NODE_ENV !== "production") {
    const swaggerPath = path.resolve(__dirname, "routes/swagger.json");
    const swaggerDocument = JSON.parse(fs.readFileSync(swaggerPath, 'utf8'));
    app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));
    console.log("Swagger Doc available at: http://localhost:" + PORT + "/api-docs");
}




// XAC DINH DANG NHAP LA CUA MANAGER HAY STAFF
async function initDefaultManagers() {
    try {

        if (!process.env.DEFAULT_MANAGER_ID) { throw new Error('Missing .env keys')};
        // Manager default
        const managerService = new ManagerService()
        const managerUsername = process.env.DEFAULT_MANAGER_USERNAME || 'manager1';
        let existingManager = await managerService.getUserName(managerUsername);
        if (!existingManager) {
            const dto: CreateManagerDto = {
                id: String(process.env.DEFAULT_MANAGER_ID),
                name: String(process.env.DEFAULT_MANAGER_NAME),
                userName: String(process.env.DEFAULT_MANAGER_USERNAME),
                password: String(process.env.DEFAULT_MANAGER_PASSWORD),
                role: (process.env.DEFAULT_MANAGER_ROLE as Role)
            };
            await managerService.create(dto);
            console.log(`Default manager '${managerUsername}' created.`);
        }

        // Staff default
        const staffUsername = process.env.DEFAULT_STAFF_USERNAME || 'staff';
        let existingStaff = await managerService.getUserName(staffUsername);

        if (!existingStaff) {
            const dto: CreateManagerDto = {
                id: String(process.env.DEFAULT_STAFF_ID),
                name: String(process.env.DEFAULT_STAFF_NAME),
                userName: String(process.env.DEFAULT_STAFF_USERNAME),
                password: String(process.env.DEFAULT_STAFF_PASSWORD),
                role: (process.env.DEFAULT_STAFF_ROLE as Role)
            };
            await managerService.create(dto);
            console.log(`Default staff '${staffUsername}' created.`);
        }
    } catch (error: any) {
        console.error("Error initializing default managers:", error.message, error.stack);
        return;
    }
}


app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
    console.error(err.stack);
    if (!res.headersSent){
        res.status(500).json({error: "Something went wrong!"});
    }
    next();
})


app.listen(PORT, async () => {                                                        // Khoi dong sever
    console.log(`Zoo Management API running at ${PORT}`);
    await initDefaultManagers();                                                     // Goi ham initDefaultManager de xac dinh staff hay manager
});
