const express = require("express");
import { Request, Response} from "express";                                     // Router: dung de dinh nghia duong dan cho ung dung, Request: yeu cau http, Response: dai hien cho phan hoi

import enclosureRouter from "../src/controllers/enclosureController"
import animalRouter from "../src/controllers/animalController"
import foodRouter from "../src/controllers/foodController"
import feedRecordRouter from "../src/controllers/feedRecordController"
import staffRouter from "../src/controllers/staffController"
import managerRouter from "../src/controllers/managerController"

import { NextFunction } from "express";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());                                                                   // parse JSON body

app.use('/enclosures', enclosureRouter);                                                 // gan router cho enclosure, de goi API trong postman
app.use('/animals', animalRouter);                                                      // Gan router cho animal, de goi API trong postman
app.use('/foods', foodRouter);                                                         // Gam router cho food, de goi API trong postman
app.use('/feed_records', feedRecordRouter);                                            // Gan router cho feedRecord, de goi API trong postman
app.use('/staffs', staffRouter);                                                     // Gan router cho staff, de goi API trong postman
app.use('/managers', managerRouter);                                                // Gan router cho manager, de goi API trong postman

app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
    console.error(err.stack);
    res.status(500).json({error: "Something went wrong!"});
})

app.put

app.listen(PORT, () => {                                                        // Khoi dong sever
    console.log(`Zoo Management API running at ${PORT}`);
});
