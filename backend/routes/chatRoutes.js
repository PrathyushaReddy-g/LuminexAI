import express from "express";
import dotenv from "dotenv";
import Groq from "groq-sdk";

import { executeQuery } from "../tools/queryTool.js";
import { validateQuery } from "../middleware/queryValidator.js";
import { getSchema } from "../database/schemaService.js";
import { saveAuditLog } from "../tools/auditLogger.js";

dotenv.config();

const router = express.Router();

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

// ===================================
// GET DATABASE SCHEMA
// ===================================

router.get("/schema", async (req, res) => {
  try {
    const schema = await getSchema();
    res.json(schema);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      error: "Failed to fetch schema",
    });
  }
});

// ===================================
// EXECUTE MANUAL SQL QUERY
// ===================================

router.post("/query", async (req, res) => {
  try {
    const { sql } = req.body;

    if (!sql) {
      return res.status(400).json({
        error: "SQL query is required",
      });
    }

    validateQuery(sql);

    const result = await executeQuery(sql);

    saveAuditLog(
      "Dashboard Query",
      sql,
      "SUCCESS"
    );

    res.json(result);
  } catch (error) {
    console.log(error);

    saveAuditLog(
      "Dashboard Query",
      req.body.sql || "",
      "FAILED"
    );

    res.status(500).json({
      error: error.message,
    });
  }
});

// ===================================
// CHAT ROUTE
// ===================================

router.post("/chat", async (req, res) => {
  let sql = "";

  try {
    const { message } = req.body;

    const lowerMsg = message.toLowerCase().trim();


    // ===================================
// BUSINESS RECOMMENDATIONS
// ===================================

if (
  lowerMsg.includes("recommend") ||
  lowerMsg.includes("recommendation") ||
  lowerMsg.includes("suggest") ||
  lowerMsg.includes("improve sales") ||
  lowerMsg.includes("increase sales") ||
  lowerMsg.includes("business strategy") ||
  lowerMsg.includes("business advice") ||
  lowerMsg.includes("insight")
) {

  const recommendationResponse =
    await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content: `
You are Luminex AI.

You are an expert Business Intelligence Consultant.

Provide practical business recommendations,
strategies and insights.

Give responses in bullet points.

Keep responses concise and professional.
          `,
        },
        {
          role: "user",
          content: message,
        },
      ],

      model: "llama-3.3-70b-versatile",
    });

  return res.json({
    reply:
      recommendationResponse.choices[0]
        .message.content,

    chart: false,
    diagram: false,
    flowchart: false,
  });
}
    // ===================================
    // ER DIAGRAM
    // ===================================

    if (
      lowerMsg.includes("er diagram") ||
      lowerMsg.includes("schema diagram") ||
      lowerMsg.includes("draw er") ||
      lowerMsg.includes("database diagram")
    ) {
      return res.json({
        diagram: true,

        reply: `
erDiagram
CUSTOMERS ||--o{ ORDERS : places
PRODUCTS ||--o{ ORDERS : contains

CUSTOMERS {
  INTEGER id
  TEXT name
  TEXT email
  TEXT city
}

PRODUCTS {
  INTEGER id
  TEXT name
  REAL price
  TEXT category
  INTEGER stock
}

ORDERS {
  INTEGER id
  INTEGER customer_id
  INTEGER product_id
  INTEGER quantity
  TEXT order_date
}
`,
      });
    }

    // ===================================
    // FLOWCHART
    // ===================================

    if (
      lowerMsg.includes("flowchart") ||
      lowerMsg.includes("process flow") ||
      lowerMsg.includes("workflow")
    ) {
      return res.json({
        flowchart: true,

        reply: `
flowchart TD
A[Customer Places Order]
--> B[Validate Order]
B --> C[Check Product Stock]
C --> D[Create Order]
D --> E[Update Inventory]
E --> F[Generate Invoice]
F --> G[Order Completed]
`,
      });
    }

    // ===================================
    // INTENT DETECTION
    // ===================================

    const intentPrompt = `
Classify the user message into ONLY one category.

Categories:
1. conversation
2. database

Examples:

hello -> conversation
how are you -> conversation
who are you -> conversation

show customers -> database
sales report -> database
monthly revenue -> database

User: ${message}

Category:
`;

    const intentResponse =
      await groq.chat.completions.create({
        messages: [
          {
            role: "user",
            content: intentPrompt,
          },
        ],

        model: "llama-3.3-70b-versatile",
        temperature: 0,
      });

    const intent =
      intentResponse.choices[0].message.content
        .trim()
        .toLowerCase();

    console.log("Intent:", intent);

    // ===================================
    // NORMAL CONVERSATION
    // ===================================

    if (intent.includes("conversation")) {
      const chatResponse =
        await groq.chat.completions.create({
          messages: [
            {
              role: "system",
              content: `
You are Luminex AI.

You are a professional Business Intelligence assistant.

Reply naturally, professionally and helpfully.

Keep responses short.
`,
            },

            {
              role: "user",
              content: message,
            },
          ],

          model: "llama-3.3-70b-versatile",
        });

      return res.json({
        reply:
          chatResponse.choices[0].message.content,

        chart: false,
        diagram: false,
        flowchart: false,
      });
    }

    // ===================================
    // GET DATABASE SCHEMA
    // ===================================

    const schemaObject = await getSchema();

    const schema = JSON.stringify(
      schemaObject,
      null,
      2
    );
// ===================================
// SQL GENERATION
// ===================================

const sqlPrompt = `
You are Luminex AI, an expert Business Intelligence assistant.

Your task is to convert natural language questions into SQLite SELECT queries.

Current Database Schema:

${schema}

Instructions:

1. Carefully study the schema before generating SQL.
2. Use ONLY tables and columns present in the schema.
3. Generate ONLY SQLite compatible SELECT queries.
4. Never generate INSERT, UPDATE, DELETE, DROP, ALTER, CREATE or TRUNCATE.
5. Return ONLY SQL.
6. No explanations.
7. No markdown.
8. Use JOIN whenever relationships exist.
9. Use GROUP BY, ORDER BY, LIMIT and aggregate functions whenever needed.
10. Use SQLite syntax only.
11. Never use PostgreSQL syntax.
12. Never use MySQL syntax.
13. Never use EXTRACT().
14. For date analysis use:
    strftime('%m', column_name)
15. Never invent table names.
16. Never invent column names.
17. If the exact information is unavailable, use the closest possible table/column from the schema.
18. If the question cannot be answered using the database schema, return:

NOT_DATABASE

SELECT 'Question not related to database' AS message;

Examples:

Question:
Show all customers

SQL:
SELECT * FROM customers;

Question:
Customers in Chennai

SQL:
SELECT * FROM customers
WHERE city='Chennai';

Question:
Top products

SQL:
SELECT * FROM products
LIMIT 5;

Question:
Monthly sales trend

SQL:
SELECT
strftime('%m', order_date) AS month,
SUM(total_amount) AS sales
FROM orders
GROUP BY month
ORDER BY month;

User Question:
${message}

SQL:
`;

    const completion =
      await groq.chat.completions.create({
        messages: [
          {
            role: "user",
            content: sqlPrompt,
          },
        ],

        model: "llama-3.3-70b-versatile",
        temperature: 0,
      });

    sql =
      completion.choices[0].message.content;

    sql = sql
      .replace(/```sql/g, "")
      .replace(/```/g, "")
      .trim();

      console.log("Schema Sent To AI:");
console.log(schema);

console.log("Generated SQL:");
console.log(sql);
if (sql.includes("NOT_DATABASE"))  {

  console.log(
    "Switching to normal AI conversation..."
  );

  const aiResponse =
    await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content: `
You are Luminex AI.

You are an intelligent Business Intelligence assistant.

You can answer:
- General questions
- Business strategy questions
- Sales recommendations
- Data insights
- Career questions
- Technical questions
- Casual conversation

Provide helpful, professional and concise responses.
          `,
        },
        {
          role: "user",
          content: message,
        },
      ],

      model: "llama-3.3-70b-versatile",
    });

  return res.json({
    reply:
      aiResponse.choices[0].message.content,

    chart: false,
    diagram: false,
    flowchart: false,
  });
}
    // Backup fix for EXTRACT()

    if (sql.includes("EXTRACT(")) {
      sql = `
SELECT
strftime('%m', order_date) AS month,
SUM(total_amount) AS total_sales
FROM orders
GROUP BY month
ORDER BY month;
`;
    }

    console.log("Generated SQL:", sql);

    validateQuery(sql);

    const result = await executeQuery(sql);

    saveAuditLog(
      message,
      sql,
      "SUCCESS"
    );

    const chart =
      lowerMsg.includes("chart") ||
      lowerMsg.includes("graph") ||
      lowerMsg.includes("analysis") ||
      lowerMsg.includes("trend") ||
      lowerMsg.includes("visual") ||
      lowerMsg.includes("sales");

    return res.json({
      reply: result,
      chart,
      diagram: false,
      flowchart: false,
      sql,
    });

  } catch (error) {
    console.log(error);

    saveAuditLog(
      req.body.message || "",
      sql,
      "FAILED"
    );

    return res.status(500).json({
      error: error.message,
    });
  }
});

export default router;