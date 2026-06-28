import {
  getConnection,
  getConnectionType,
} from "./connectionManager.js";

export const getSchema = async () => {
  try {
   const db = await getConnection();
    const type = getConnectionType();

    console.log("Database Type:", type);
    console.log("Database Connection:", db);

    let schema = {};

    // ==========================
    // SQLITE
    // ==========================

    if (type === "sqlite") {
      const tables = await db.all(
        "SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%'"
      );

      console.log("SQLite Tables:", tables);

      for (const table of tables) {
        const columns = await db.all(
          `PRAGMA table_info(${table.name})`
        );

        console.log(
          `Columns in ${table.name}:`,
          columns
        );

        schema[table.name] = columns.map(
          (col) => col.name
        );
      }
    }

    // ==========================
    // MYSQL
    // ==========================

    else if (type === "MySQL") {
      const [tables] = await db.query(
        "SHOW TABLES"
      );

      console.log("MySQL Tables:", tables);

      for (const row of tables) {
        const tableName = Object.values(row)[0];

        const [columns] = await db.query(
          `DESCRIBE ${tableName}`
        );

        schema[tableName] = columns.map(
          (col) => col.Field
        );
      }
    }

    // ==========================
    // POSTGRESQL
    // ==========================

    else if (type === "PostgreSQL") {
      const tables = await db.query(`
        SELECT table_name
        FROM information_schema.tables
        WHERE table_schema='public'
      `);

      console.log(
        "PostgreSQL Tables:",
        tables.rows
      );

      for (const row of tables.rows) {
        const tableName = row.table_name;

        const columns = await db.query(`
          SELECT column_name
          FROM information_schema.columns
          WHERE table_name='${tableName}'
        `);

        schema[tableName] =
          columns.rows.map(
            (col) => col.column_name
          );
      }
    }

    console.log("Final Schema:", schema);

    return schema;

  } catch (error) {
    console.log(
      "Schema Fetch Error:",
      error
    );

    return {};
  }
};