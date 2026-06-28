import sqlite3 from "sqlite3";

const db = new sqlite3.Database("./database/ecommerce.db");

db.serialize(() => {

  // ======================
  // Customers Table
  // ======================

  db.run(`
    CREATE TABLE IF NOT EXISTS customers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE,
      city TEXT
    )
  `);

  // ======================
  // Products Table
  // ======================

  db.run(`
    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      category TEXT,
      price REAL,
      stock INTEGER
    )
  `);

  // ======================
  // Orders Table
  // ======================

  db.run(`
    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      customer_id INTEGER,
      order_date TEXT,
      total_amount REAL,

      FOREIGN KEY(customer_id)
      REFERENCES customers(id)
    )
  `);

  // ======================
  // Order Items Table
  // ======================

  db.run(`
    CREATE TABLE IF NOT EXISTS order_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,

      order_id INTEGER,

      product_id INTEGER,

      quantity INTEGER,

      unit_price REAL,

      FOREIGN KEY(order_id)
      REFERENCES orders(id),

      FOREIGN KEY(product_id)
      REFERENCES products(id)
    )
  `);

  // ======================
  // Insert Customers
  // ======================

  db.run(`
    INSERT INTO customers (name,email,city)
    VALUES
    ('John Doe','john@gmail.com','New York'),
    ('Alice Smith','alice@gmail.com','London'),
    ('Bob Johnson','bob@gmail.com','Chennai'),
    ('David Lee','david@gmail.com','Bangalore'),
    ('Emma Watson','emma@gmail.com','Hyderabad')
  `);

  // ======================
  // Insert Products
  // ======================

  db.run(`
    INSERT INTO products (name,category,price,stock)
    VALUES
    ('Laptop','Electronics',70000,25),
    ('Phone','Electronics',40000,40),
    ('Headphones','Accessories',3000,100),
    ('Smart Watch','Electronics',12000,50),
    ('Keyboard','Accessories',2500,80)
  `);

  // ======================
  // Insert Orders
  // ======================

  db.run(`
    INSERT INTO orders
    (customer_id,order_date,total_amount)
    VALUES
    (1,'2026-01-15',73000),
    (2,'2026-02-20',40000),
    (3,'2026-03-10',14500),
    (4,'2026-03-25',72500),
    (5,'2026-04-12',12000)
  `);

  // ======================
  // Insert Order Items
  // ======================

  db.run(`
    INSERT INTO order_items
    (order_id,product_id,quantity,unit_price)
    VALUES
    (1,1,1,70000),
    (1,3,1,3000),

    (2,2,1,40000),

    (3,4,1,12000),
    (3,5,1,2500),

    (4,1,1,70000),
    (4,5,1,2500),

    (5,4,1,12000)
  `);

  console.log("Database created successfully!");
});

db.close();