const JWT_SECRET = process.env.JWT_SECRET || "ygfasdasavviubvdsvbdsuvgsivisvsuav";
import jwt from "jsonwebtoken";
export class AuthService {
    static generateToken(payload: object ) {
        return jwt.sign(payload, JWT_SECRET, { expiresIn: "1h" });
    }
    static verifyToken(token:string):any {
        return jwt.verify(token, JWT_SECRET);
        
    }
}


