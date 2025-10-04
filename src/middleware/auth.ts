import { Request, Response, NextFunction } from "express";

import jwt, { JwtPayload } from "jsonwebtoken";

import 'dotenv/config';

// LAY KEY TRONG THU MUC .env DE KIEM TRA && BAO MAT
const SECRET_KEY = process.env.SECRET_KEY || 'fallback_secret_key';

// VIET MOT HAM DUNG DE KIEM TRA ROLE VA SECRET_KEY
export const authMiddleware = (requiredRole: string[]) => {
    return (req: Request, res: Response, next: NextFunction) => {

        const authHeader = req.headers.authorization;                                                               // Lay token khi chay

        // Kiem tra token co khop khong (Token la chuoi ki tu phia sau Bearer)
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({error: "No token provided or invalid format"});
        }

        const token = authHeader.split(' ')[1];

        try{

            if (SECRET_KEY !== undefined){

                // KIEM TRA TOKEN VA ROLE
                const decoded = jwt.verify(token, SECRET_KEY) as JwtPayload;                               // Xac thuc token
                if (!decoded || !requiredRole.includes(decoded.role)) {                                   // Kiem tra role trong token co khop voi requiredRole khong
                    return res.status(403).json({error: "InsufficLient permissions!"});
                }

                next();
            }
            else{
                console.log("SECRET_KEY is not undefined.");
                return;
            }
            
        } catch {
            res.status(401).json({error: "Invalid token!"});
            return;
        }
    };
};