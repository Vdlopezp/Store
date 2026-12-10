import db from "../config/databases.js";


export const getClientes = async (req, res) => {
    try {
        const [dataStore] = await db.query("select * from clientes");
        res.status(200).send(dataStore);
    } catch (error) {
        res.status(500).send({ mensaje: "Error interno del servidor: " + error });
    }
};


export const postClientes = async (req, res) => {
    try {
        const [user] = req.body;
        await db.query("insert into clientes (nombre, edad) values (?, ?)", [user.nombre, user.edad]);
        res.status(200).send({ mensaje: "El cliente fue guardado correctamente" });
    } catch (error) {
        res.status(500).send({ mensaje: "Error interno del servidor: " + error });
    }
};