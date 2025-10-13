import { Request, Response, NextFunction } from "express";

import jwt, { JwtPayload } from "jsonwebtoken";                                                                            // Thu vien de verify + decode token

import 'dotenv/config';

// LAY KEY TRONG THU MUC .env DE KIEM TRA && BAO MAT
const SECRET_KEY = process.env.SECRET_KEY || 'fallback_secret_key';                                                     // Them fall_back_secret de tranh loi crash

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
                const decoded = jwt.verify(token, SECRET_KEY) as JwtPayload;                                              // Xac thuc token
                if (requiredRole.length > 0 && !requiredRole.includes(decoded.role)) {                                   // Kiem tra role trong token co khop voi requiredRole khong
                    return res.status(403).json({error: "Insufficient permissions!"});
                }
                (req as any).user = decoded;                                                                          // Luu decoded user vao request de controller dung 
                next();
            }
            else{
                console.log("SECRET_KEY is not undefined.");
                return;
            }
            
        } catch (err) {
            console.log("Auth error: ", err)
            return res.status(401).json({error: "Invalid token!"});
        }
    };
};

// Ham nay duoc dung trong controller (Request, Security, @SuccessResponse) de tu dong xac minh 
export async function expressAuthentication(request: Request, securityName: string, scope ?: string[]): Promise <any> {
    const authHeader = request.headers.authorization;                                                   // Lay header cua Authorization tu request
    const SECRET_KEY = process.env.SECRET_KEY || "fallback_secret_key";


    // Kiem tra header phai bat dau bang bearer 
    if (!authHeader || !authHeader.startsWith("Bearer ")){
        throw new Error ("No token provided or invalid format");
    }

    // Tach token ra de kiem tra (token la chuoi string sau bearer)
    const token = authHeader.split(" ")[1];
    try {
        const decoded = jwt.verify(token, SECRET_KEY) as JwtPayload;                            // So sanh token va SECRET_KEY

        if (scope && scope.length > 0 && !scope.includes(decoded.role)){                      // Neu scope ton tai ma role ko khop thi nem ra loi
            throw new Error("Insufficient permissions");
        }
        return decoded;
    } catch (err) {
        throw new Error("Invalid token");
    }
}