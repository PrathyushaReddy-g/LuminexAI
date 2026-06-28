import pkg from "pg";

const { Client } = pkg;

const connectPostgres = async (config) => {
  try {
    const client = new Client({
      host: config.host,
      port: config.port || 5432,
      user: config.username,
      password: config.password,
      database: config.database,
    });

    await client.connect();

    console.log("✅ PostgreSQL Connected");

    return client;
  } catch (error) {
    console.log(error);
    throw new Error(
      "Failed to connect PostgreSQL database"
    );
  }
};

export default connectPostgres;