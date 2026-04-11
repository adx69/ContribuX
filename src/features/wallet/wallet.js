import pool from "@/lib/db";

export async function getWallet(userId, db = pool) {
  await db.execute(
    "INSERT INTO Wallet (id, userId) VALUES (UUID(), ?) ON DUPLICATE KEY UPDATE id = Wallet.id",
    [userId]
  );
  const [[wallet]] = await db.execute("SELECT id, balance FROM Wallet WHERE userId = ? FOR UPDATE", [userId]);
  return wallet;
}
