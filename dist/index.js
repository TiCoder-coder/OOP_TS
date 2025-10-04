"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express = require("express");
const enclosureController_1 = __importDefault(require("../src/controllers/enclosureController"));
const animalController_1 = __importDefault(require("../src/controllers/animalController"));
const foodController_1 = __importDefault(require("../src/controllers/foodController"));
const feedRecordController_1 = __importDefault(require("../src/controllers/feedRecordController"));
const managerController_1 = __importDefault(require("../src/controllers/managerController"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
require("dotenv/config");
const managerService_1 = require("./services/managerService");
const enums_1 = require("./enums/enums");
const app = express();
const PORT = process.env.PORT || 3000;
const SECRET_KEY = process.env.SECRET_KEY || 'fallback_secret_key';
const MANAGER_HASH = '$2b$10$.WEv6ZZ8bygvyQAWqnmti.qc9gVgLZrCeqWpck.q0XqCHdtQ7s9fu';
const STAFF_HASH = '$2b$10$glLYjElxot00TOFreEQK6.5piUUey5Eijs5QXF.Oa5L4BH9qwaHtK';
app.use(express.json()); // parse JSON body
app.use('/enclosures', enclosureController_1.default); // gan router cho enclosure, de goi API trong postman
app.use('/animals', animalController_1.default); // Gan router cho animal, de goi API trong postman
app.use('/foods', foodController_1.default); // Gam router cho food, de goi API trong postman
app.use('/feed_records', feedRecordController_1.default); // Gan router cho feedRecord, de goi API trong postman
app.use('/managers', managerController_1.default); // Gan router cho manager, de goi API trong postman
// Unified login
app.post('/login', async (req, res) => {
    const { userName, password } = req.body;
    if (!userName || !password) {
        return res.status(400).json({ error: "Username and password required!" });
    }
    try {
        const managerService = new managerService_1.ManagerService();
        const payload = await managerService.authenticate(userName, password);
        if (!payload) {
            return res.status(401).json({ error: "Invalid credentials!" });
        }
        const token = jsonwebtoken_1.default.sign(payload, SECRET_KEY, { expiresIn: '1h' });
        return res.json({ token, user: payload });
    }
    catch (error) {
        console.log("Login error: ", error.message, error.stack);
        res.status(500).json({ error: "Authentication failed!" });
    }
});
// Init default managers/staff
async function initDefaultManagers() {
    try {
        // Manager default
        const managerService = new managerService_1.ManagerService();
        const managerUsername = process.env.DEFAULT_MANAGER_USERNAME || 'manager1';
        let existingManager = await managerService.getUserName(managerUsername);
        if (!existingManager) {
            const dto = {
                id: process.env.DEFAULT_MANAGER_ID || 'mana1',
                name: process.env.DEFAULT_STAFF_NAME || 'Default Manager',
                userName: managerUsername,
                password: process.env.DEFAULT_MANAGER_PASSWORD || 'manager@123',
                role: process.env.DEFAULT_MANAGER_ROLE || enums_1.Role.Manager
            };
            await managerService.create(dto);
            console.log(`Default manager '${managerUsername}' created.`);
        }
        // Staff default
        const staffUsername = process.env.DEFAULT_STAFF_USERNAME || 'staff';
        let existingStaff = await managerService.getUserName(staffUsername);
        if (!existingStaff) {
            const dto = {
                id: process.env.DEFAULT_STAFF_ID || 'staff1',
                name: process.env.DEFAULT_STAFF_NAME || 'Default Staff',
                userName: staffUsername,
                password: process.env.DEFAULT_STAFF_PASSWORD || 'staff@123',
                role: process.env.DEFAULT_STAFF_ROLE || enums_1.Role.Staff
            };
            await managerService.create(dto);
            console.log(`Default staff '${staffUsername}' created.`);
        }
    }
    catch (error) {
        console.error("Error initializing default managers:", error.message, error.stack);
    }
}
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: "Something went wrong!" });
});
app.listen(PORT, async () => {
    console.log(`Zoo Management API running at ${PORT}`);
    await initDefaultManagers();
});
