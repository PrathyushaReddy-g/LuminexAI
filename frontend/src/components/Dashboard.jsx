import { useEffect, useState } from "react";
import axios from "axios";

import {
  FaUsers,
  FaBoxOpen,
  FaShoppingCart,
} from "react-icons/fa";

function Dashboard() {
  const [stats, setStats] = useState({
    customers: 0,
    products: 0,
    orders: 0,
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const customers = await axios.post(
        "http://localhost:5000/api/query",
        {
          sql: "SELECT COUNT(*) AS count FROM customers",
        }
      );

      const products = await axios.post(
        "http://localhost:5000/api/query",
        {
          sql: "SELECT COUNT(*) AS count FROM products",
        }
      );

      const orders = await axios.post(
        "http://localhost:5000/api/query",
        {
          sql: "SELECT COUNT(*) AS count FROM orders",
        }
      );

      setStats({
        customers: customers.data[0].count,
        products: products.data[0].count,
        orders: orders.data[0].count,
      });
    } catch (error) {
      console.log(error);
    }
  };

  const cards = [
    {
      title: "Customers",
      subtitle: "Total Customers",
      value: stats.customers,
      icon: <FaUsers />,
      glow: "#2563eb",
    },
    {
      title: "Products",
      subtitle: "Total Products",
      value: stats.products,
      icon: <FaBoxOpen />,
      glow: "#a855f7",
    },
    {
      title: "Orders",
      subtitle: "Total Orders",
      value: stats.orders,
      icon: <FaShoppingCart />,
      glow: "#14b8a6",
    },
  ];

  return (
    <div
      style={{
        width: "100%",
        maxWidth: "850px",
        margin: "0 auto 25px auto",

        display: "grid",

        gridTemplateColumns:
          "repeat(3, minmax(0, 1fr))",

        gap: "20px",
      }}
    >
      {cards.map((card, index) => (
        <div
          key={index}
          style={{
            height: "160px",

            background:
              "rgba(255,255,255,0.05)",

            backdropFilter: "blur(20px)",

            border:
              "1px solid rgba(255,255,255,0.08)",

            borderRadius: "25px",

            padding: "18px",

            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",

            boxSizing: "border-box",

            boxShadow:
              "0 10px 25px rgba(0,0,0,0.3)",

            borderBottom:
              `3px solid ${card.glow}`,

            transition: "0.3s ease",

            cursor: "pointer",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform =
              "translateY(-5px)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform =
              "translateY(0px)";
          }}
        >
          <div
            style={{
              fontSize: "32px",
              color: card.glow,
              marginBottom: "12px",
            }}
          >
            {card.icon}
          </div>

          <h2
            style={{
              margin: 0,
              fontSize: "18px",
              color: "white",
              fontWeight: "600",
            }}
          >
            {card.title}
          </h2>

          <h1
            style={{
              margin: "8px 0 4px 0",

              fontSize: "42px",

              color: "#60a5fa",

              lineHeight: 1,
            }}
          >
            {card.value}
          </h1>

          <p
            style={{
              margin: 0,

              color: "#94a3b8",

              fontSize: "13px",

              textAlign: "center",
            }}
          >
            {card.subtitle}
          </p>
        </div>
      ))}
    </div>
  );
}

export default Dashboard;