import fs from "fs";

const LOG_FILE = "./database/auditLogs.json";

export const saveAuditLog = (
  userQuery,
  sqlQuery,
  status
) => {
  try {
    let logs = [];

    if (fs.existsSync(LOG_FILE)) {
      logs = JSON.parse(
        fs.readFileSync(LOG_FILE, "utf8")
      );
    }

    logs.push({
      id: Date.now(),
      timestamp: new Date().toLocaleString(),
      userQuery,
      sqlQuery,
      status,
    });

    fs.writeFileSync(
      LOG_FILE,
      JSON.stringify(logs, null, 2)
    );
  } catch (error) {
    console.log("Audit Log Error:", error);
  }
};