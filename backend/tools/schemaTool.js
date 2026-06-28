import sqlite3 from "sqlite3";

export const getSchema = () => {
  return new Promise((resolve, reject) => {
    const db = new sqlite3.Database("./database/ecommerce.db");

    db.all(
      "SELECT name FROM sqlite_master WHERE type='table'",
      [],
      (err, tables) => {
        if (err) {
          reject(err);
          return;
        }

        let schema = {};
        let pending = tables.length;

        tables.forEach((table) => {
          db.all(`PRAGMA table_info(${table.name})`, [], (err, cols) => {
            if (err) {
              reject(err);
              return;
            }

            schema[table.name] = cols.map((col) => ({
              name: col.name,
              type: col.type,
            }));

            pending--;

            if (pending === 0) {
              db.close();
              resolve(schema);
            }
          });
        });
      }
    );
  });
};