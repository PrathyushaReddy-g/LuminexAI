const blockedKeywords = [
  "DROP",
  "DELETE",
  "UPDATE",
  "INSERT",
  "ALTER",
  "TRUNCATE",
  "CREATE",
  "REPLACE",
  "GRANT",
  "REVOKE",
  "EXEC",
  "MERGE",
];

export const validateQuery = (sql) => {
  const upperSQL = sql.toUpperCase();

  // Only SELECT and WITH queries allowed
  if (
    !upperSQL.startsWith("SELECT") &&
    !upperSQL.startsWith("WITH")
  ) {
    throw new Error(
      "Only read-only queries are allowed."
    );
  }

  // Block dangerous keywords
  for (const keyword of blockedKeywords) {
    if (upperSQL.includes(keyword)) {
      throw new Error(
        `Blocked keyword detected: ${keyword}`
      );
    }
  }

  return true;
};