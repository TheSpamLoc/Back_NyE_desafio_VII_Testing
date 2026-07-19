import { getPlayers, addPlayer } from '../db/consultas.js';

export const obtenerJugadores = async (req, res) => {
    try {
        const { teamID } = req.params;
        const jugadores = await getPlayers(teamID);
        res.json(jugadores);
    } catch (error) {
        res.status(500).json({ error: "Error al obtener los jugadores" });
    }
};

export const registrarJugador = async (req, res) => {
    try {
        const { teamID } = req.params;
        const jugador = req.body;
        await addPlayer(jugador, teamID);
        res.status(201).json({ message: "Jugador registrado con éxito" });
    } catch (error) {
        res.status(500).json({ error: "Error al registrar el jugador" });
    }
};