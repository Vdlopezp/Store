import express from "express";
import {getClientes, postClientes} from "../controllers/clientesController.js";


const routeClientes = express.Router();


routeClientes.get("/api/get", getClientes);
routeClientes.post("/api/save", postClientes);


export default routeClientes;