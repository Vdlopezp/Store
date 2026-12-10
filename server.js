import express from "express";
import mysql from "mysql2/promise";
import cors from "cors";
import dotenv from "dotenv";
import swaggerui from 'swagger-ui-express';

import routeClientes  from "./routes/routesclientes.js";
import swaggerDocument from './swagger-output.json' with {type: 'json'};

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use(routeClientes);

app.use('/api/docs',
  swaggerui.serve,
  swaggerui.setup(swaggerDocument)
);




    app.listen(3000, () => {
      console.log("Mi servidor esta activo http://localhost:3000");
      console.log('Swagger http://localhost:3000/api/docs');
})

