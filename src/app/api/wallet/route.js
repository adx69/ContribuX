import { getWallet } from "@/features/wallet/wallet";
import { getSession } from "@/lib/session";
import pool from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await getSession();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const userId = session.user.id;

  try {
    const wallet = await getWallet(userId);

    const [transactions] = await pool.query(
      "SELECT * FROM Transaction WHERE walletId = ? ORDER BY createdAt DESC LIMIT 20",
      [wallet.id]
    );

    return NextResponse.json({
      balance: wallet.balance,
      transactions,
    });
  } catch (error) {
    console.error("Wallet DB Error:", error);
    return NextResponse.json({ error: "Failed to fetch wallet contents" }, { status: 500 });
  }
}
