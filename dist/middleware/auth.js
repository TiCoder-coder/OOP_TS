"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authMiddleware = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
require("dotenv/config");
const SECRET_KEY = process.env.SECRET_KEY || 'fallback_secret_key';
const authMiddleware = (requiredRole) => {
    return (req, res, next) => {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({ error: "No token provided or invalid format" });
        }
        const token = authHeader.split(' ')[1];
        try {
            if (SECRET_KEY !== undefined) {
                const decoded = jsonwebtoken_1.default.verify(token, SECRET_KEY); // Xac thuc token
                if (!decoded || !requiredRole.includes(decoded.role)) { // Kiem tra role trong token co khop voi requiredRole khong
                    return res.status(403).json({ error: "InsufficLient permissions!" });
                }
                next();
            }
            else {
                console.log("SECRET_KEY is not undefined.");
                return;
            }
        }
        catch {
            res.status(401).json({ error: "Invalid token!" });
        }
    };
};
exports.authMiddleware = authMiddleware;
