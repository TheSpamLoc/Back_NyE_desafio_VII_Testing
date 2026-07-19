import jwt from 'jsonwebtoken';
import { secretKey } from '../utils.js';

export const loginUsuario = (req, res) => {
    const { username, password } = req.body;

    if (username === "admin" && password === "1234") {
        const token = jwt.sign({ username }, secretKey, { expiresIn: '1h' });
        res.json({ token });
    } else {
        res.status(400).json({ error: "Credenciales incorrectas" });
    }
};