const fs = require("node:fs/promises");
const path = require("node:path");
const mysql = require("mysql2/promise");
require("dotenv").config({ path: [".env.local", ".env"] });

const databaseDir = path.join(__dirname, "..", "database");

async function addSampleUsers(db) {
  const users = JSON.parse(await fs.readFile(path.join(databaseDir, "sample-users.json"), "utf8"));
  await db.beginTransaction();
  try {
    for (const { id, name, email, department, bio } of users) {
      const [[existing]] = await db.execute("SELECT id FROM user WHERE id = ? OR email = ? LIMIT 1", [id, email]);
      if (existing) continue;

      await db.execute(
        `INSERT INTO user (id, name, email, emailVerified, createdAt, updatedAt, department, bio)
         VALUES (?, ?, ?, 1, NOW(), NOW(), ?, ?)`,
        [id, name, email, department, bio]
      );
      await db.execute("INSERT INTO Wallet (id, userId) VALUES (UUID(), ?)", [id]);
    }
    await db.commit();
  } catch (error) {
    await db.rollback();
    throw error;
  }
}

async function main() {
  if (!process.env.DATABASE_URL) throw new Error("Set DATABASE_URL in .env.local first.");
  const schema = await fs.readFile(path.join(databaseDir, "schema.sql"), "utf8");
  const db = await mysql.createConnection(process.env.DATABASE_URL);
  try {
    for (const statement of schema.split(";").map(sql => sql.trim()).filter(Boolean)) {
      await db.query(statement);
    }
    if (process.argv.includes("--sample")) await addSampleUsers(db);
    console.log("Database ready.");
  } finally {
    await db.end();
  }
}

main().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
