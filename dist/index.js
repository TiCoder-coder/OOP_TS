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
const staffController_1 = __importDefault(require("../src/controllers/staffController"));
const managerController_1 = __importDefault(require("../src/controllers/managerController"));
const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json()); // parse JSON body
app.use('/enclosures', enclosureController_1.default); // gan router cho enclosure, de goi API trong postman
app.use('/animals', animalController_1.default); // Gan router cho animal, de goi API trong postman
app.use('/foods', foodController_1.default); // Gam router cho food, de goi API trong postman
app.use('/feed_records', feedRecordController_1.default); // Gan router cho feedRecord, de goi API trong postman
app.use('/staffs', staffController_1.default); // Gan router cho staff, de goi API trong postman
app.use('/managers', managerController_1.default); // Gan router cho manager, de goi API trong postman
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: "Something went wrong!" });
});
app.put;
app.listen(PORT, () => {
    console.log(`Zoo Management API running at ${PORT}`);
});
