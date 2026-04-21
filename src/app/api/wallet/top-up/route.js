import { getSession } from "@/lib/session";
import { inTransaction } from "@/lib/transaction";
import { getWallet } from "@/features/wallet/wallet";
import { topUpAmounts } from "@/features/wallet/top-up-options";

export async function POST(request) {
  const session = await getSession();
  if (!session?.user) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const body = await request.json().catch(() => null);
  if (!topUpAmounts.includes(body?.amount)) {
    return Response.json({ error: "Choose a listed credit amount" }, { status: 400 });
  }
  try {
    await inTransaction(async db => {
      const wallet = await getWallet(session.user.id, db);
      await db.execute("UPDATE Wallet SET balance = balance + ? WHERE id = ?", [body.amount, wallet.id]);
      await db.execute(
        "INSERT INTO Transaction (id, walletId, amount, description) VALUES (UUID(), ?, ?, 'Demo top-up')",
        [wallet.id, body.amount]
      );
    });
    return Response.json({ success: true, amountAdded: body.amount });
  } catch (error) {
    console.error("Demo top-up failed", error);
    return Response.json({ error: "Could not add demo credits" }, { status: 500 });
  }
}
