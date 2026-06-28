import sqlite3 from "sqlite3";
import { open } from "sqlite";

let activeConnection = null;
let activeConnectionType = "sqlite";

// ==========================
// Set Connection
// ==========================

export const setConnection = (
  db,
  type = "sqlite"
) => {
  activeConnection = db;
  activeConnectionType = type;
};

// ==========================
// Get Connection
// ==========================

export const getConnection = async () => {
  try {
    // Return existing connection
    if (activeConnection) {
      return activeConnection;
    }

    // Create new SQLite connection
    activeConnection = await open({
      filename: "./database/ecommerce.db",
      driver: sqlite3.Database,
    });

    activeConnectionType = "sqlite";

    console.log(
      "✅ Default SQLite database connected"
    );

    return activeConnection;

  } catch (error) {
    console.log(
      "❌ Database Connection Error:",
      error
    );

    throw error;
  }
};

// ==========================
// Get Current Connection Type
// ==========================

export const getConnectionType = () => {
  return activeConnectionType;
};

// ==========================
// Close Connection
// ==========================

export const closeConnection = async () => {
  try {
    if (activeConnection) {
      await activeConnection.close();

      console.log(
        "🔒 Database connection closed"
      );

      activeConnection = null;
    }
  } catch (error) {
    console.log(
      "❌ Error closing database:",
      error
    );
  }
};