import request from 'supertest';
import app from '../index.js';

describe("Pruebas de la API REST FutScript", () => {

    it("1. GET /equipos debe devolver un status 200 y un Array", async () => {
        const response = await request(app).get("/equipos");

        expect(response.statusCode).toBe(200);
        expect(response.body).toBeInstanceOf(Array);
    });

    it("2. POST /login con credenciales correctas debe devolver un Objeto", async () => {
        const credenciales = { username: "admin", password: "1234" };
        const response = await request(app).post("/login").send(credenciales);

        expect(typeof response.body).toBe("object");
        expect(response.body).toHaveProperty("token");
    });

    it("3. POST /login con credenciales incorrectas debe devolver status 400", async () => {
        const credencialesMalas = { username: "admin", password: "password_falsa" };
        const response = await request(app).post("/login").send(credencialesMalas);

        expect(response.statusCode).toBe(400);
    });

    it("4. POST /equipos/:teamID/jugadores con token debe devolver status 201", async () => {
        const credenciales = { username: "admin", password: "1234" };
        const loginResponse = await request(app).post("/login").send(credenciales);
        const token = loginResponse.body.token;


        const nuevoJugador = { name: "Jugador de Prueba", position: 1 };

        const response = await request(app)
            .post("/equipos/1/jugadores")
            .set("Authorization", `Bearer ${token}`)
            .send(nuevoJugador);

        expect(response.statusCode).toBe(201);
    });

});