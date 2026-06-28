import sqlite3 from "sqlite3";
import { open } from "sqlite";

const connectSQLite = async (config) => {
  try {
    const db = await open({
      filename:
        config.database ||
        "./database/ecommerce.db",

      driver: sqlite3.Database,
    });

    console.log("✅ SQLite Connected");

    return db;
  } catch (error) {
    console.log(error);
    throw new Error(
      "Failed to connect SQLite database"
    );
  }
};

export default connectSQLite;