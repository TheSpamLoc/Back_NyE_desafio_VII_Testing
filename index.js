import express from 'express';
import { obtenerJugadores, registrarJugador } from './controllers/jugadores.js';
import { obtenerEquipos, agregarEquipo } from './controllers/equipos.js';
import { loginUsuario } from './controllers/auth.js';
import { verificarToken } from './middlewares/authMiddleware.js';

const app = express();

app.use(express.json());

app.post("/login", loginUsuario);

app.get("/equipos", obtenerEquipos);
app.post("/equipos", verificarToken, agregarEquipo);

app.get("/equipos/:teamID/jugadores", obtenerJugadores);
app.post("/equipos/:teamID/jugadores", verificarToken, registrarJugador);

if (process.env.NODE_ENV !== 'test') {
    app.listen(3000, () => console.log("SERVER ON en el puerto 3000"));
}

export default app;