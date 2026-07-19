import jwt from 'jsonwebtoken';
import { secretKey } from '../utils.js';

export const verificarToken = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader) {
            return res.status(401).json({ error: "Token no proporcionado" });
        }

        const token = authHeader.split(" ")[1];

        jwt.verify(token, secretKey);

        next();
    } catch (error) {
        return res.status(401).json({ error: "Token inválido o expirado" });
    }
};