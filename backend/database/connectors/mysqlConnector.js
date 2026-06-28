import mysql from "mysql2/promise";

const connectMySQL = async (config) => {
  try {
    const connection = await mysql.createConnection({
      host: config.host,
      port: config.port || 3306,
      user: config.username,
      password: config.password,
      database: config.database,
    });

    console.log("✅ MySQL Connected");

    return connection;
  } catch (error) {
    console.log(error);
    throw new Error(
      "Failed to connect MySQL database"
    );
  }
};

export default connectMySQL;