const express = require("express");
import { Request, Response, NextFunction} from "express";                                     // Router: dung de dinh nghia duong dan cho ung dung, Request: yeu cau http, Response: dai hien cho phan hoi

import enclosureRouter from "../src/controllers/enclosureController"
import animalRouter from "../src/controllers/animalController"
import foodRouter from "../src/controllers/foodController"
import feedRecordRouter from "../src/controllers/feedRecordController"
import managerRouter from "../src/controllers/managerController"

import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import { error } from "console";
import 'dotenv/config'
import { ManagerService } from "./services/managerService";
import { CreateManagerDto } from "./dtos/manager/createManagerDto";
import { Role } from "./enums/enums";

const app = express();
const PORT = process.env.PORT || 3000;
const SECRET_KEY = process.env.SECRET_KEY || 'fallback_secret_key';


app.use(express.json());                                                                   // parse JSON body

app.use('/enclosures', enclosureRouter);                                                 // gan router cho enclosure, de goi API trong postman
app.use('/animals', animalRouter);                                                      // Gan router cho animal, de goi API trong postman
app.use('/foods', foodRouter);                                                         // Gam router cho food, de goi API trong postman
app.use('/feed_records', feedRecordRouter);                                           // Gan router cho feedRecord, de goi API trong postman
app.use('/managers', managerRouter);                                                 // Gan router cho manager, de goi API trong postman

// LOGIN 
app.post('/login', async (req: Request, res: Response) => {
    const { userName, password } = req.body;
    if (!userName || !password) {
        return res.status(400).json({ error: "Username and password required!" });
    }
    try {
        const managerService = new ManagerService();
        const payload = await managerService.authenticate(userName, password);
        if (!payload) {
            return res.status(401).json({ error: "Invalid credentials!" });
        }
        const token = jwt.sign(payload, SECRET_KEY, { expiresIn: '1h' });
        return res.json({ token, user: payload });
    } catch (error: any) {
        console.log("Login error: ", error.message, error.stack);
        res.status(500).json({ error: "Authentication failed!" });
    }
});


// XAC DINH DANG NHAP LA CUA MANAGER HAY STAFF
async function initDefaultManagers() {
    try {
        // Manager default
        const managerService = new ManagerService()
        const managerUsername = process.env.DEFAULT_MANAGER_USERNAME || 'manager1';
        let existingManager = await managerService.getUserName(managerUsername);
        if (!existingManager) {
            const dto: CreateManagerDto = {
                id: process.env.DEFAULT_MANAGER_ID || 'mana1',
                name: process.env.DEFAULT_STAFF_NAME || 'Default Manager',
                userName: managerUsername,
                password: process.env.DEFAULT_MANAGER_PASSWORD || 'manager@123',
                role: (process.env.DEFAULT_MANAGER_ROLE as Role) || Role.Manager
            };
            await managerService.create(dto);
            console.log(`Default manager '${managerUsername}' created.`);
        }

        // Staff default
        const staffUsername = process.env.DEFAULT_STAFF_USERNAME || 'staff';
        let existingStaff = await managerService.getUserName(staffUsername);

        if (!existingStaff) {
            const dto: CreateManagerDto = {
                id: process.env.DEFAULT_STAFF_ID || 'staff1',
                name: process.env.DEFAULT_STAFF_NAME || 'Default Staff',
                userName: staffUsername,
                password: process.env.DEFAULT_STAFF_PASSWORD || 'staff@123',
                role: (process.env.DEFAULT_STAFF_ROLE as Role) || Role.Staff
            };
            await managerService.create(dto);
            console.log(`Default staff '${staffUsername}' created.`);
        }
    } catch (error: any) {
        console.error("Error initializing default managers:", error.message, error.stack);
    }
}


app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
    console.error(err.stack);
    res.status(500).json({error: "Something went wrong!"});
})


app.listen(PORT, async () => {                                                        // Khoi dong sever
    console.log(`Zoo Management API running at ${PORT}`);
    await initDefaultManagers(); // Goi ham initDefaultManager de xac dinh staff hay manager
});
