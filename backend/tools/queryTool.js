import sqlite3 from "sqlite3";

export const executeQuery = (query) => {
  return new Promise((resolve, reject) => {
    const db = new sqlite3.Database("./database/ecommerce.db");

    db.all(query, [], (err, rows) => {
      if (err) {
        reject(err);
        return;
      }

      resolve(rows);
      db.close();
    });
  });
};