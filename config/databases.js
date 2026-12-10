import mysql2 from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

const db = mysql2.createPool(process.env.DATABASE_URL);

export default db;