import pkg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const { Pool } = pkg;

const pool = new Pool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE,
    port: process.env.DB_PORT,
    allowExitOnIdle: true
});

export const getTeams = async () => {
    const consulta = "SELECT id, name FROM equipos";
    const { rows } = await pool.query(consulta);
    return rows;
};

export const getPlayers = async (teamID) => {
    const consulta = `
        SELECT jugadores.name, posiciones.name as posicion 
        FROM jugadores 
        INNER JOIN posiciones ON jugadores.position = posiciones.id 
        WHERE jugadores.id_equipo = $1
    `;
    const valores = [teamID];
    const { rows } = await pool.query(consulta, valores);
    return rows;
};

export const addTeam = async (equipo) => {
    const consulta = "INSERT INTO equipos (name) VALUES ($1) RETURNING *";
    const valores = [equipo.name];
    const { rows } = await pool.query(consulta, valores);
    return rows[0];
};

export const addPlayer = async (jugador, teamID) => {
    const consulta = "INSERT INTO jugadores (id_equipo, position, name) VALUES ($1, $2, $3) RETURNING *";
    const valores = [teamID, jugador.position, jugador.name];
    const { rows } = await pool.query(consulta, valores);
    return rows[0];
};