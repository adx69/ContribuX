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

    const [
      [userRows],
      [listingsRows],
      [bookingsRows],
      [transactionsRows]
    ] = await Promise.all([
      pool.query("SELECT name, email, department, bio, rating, totalSessions, image FROM user WHERE id = ?", [userId]),
      pool.query("SELECT * FROM Listing WHERE providerId = ? AND isActive = 1 ORDER BY createdAt DESC", [userId]),
      pool.query(`
        SELECT B.*, 
               L.title AS l_title, L.category AS l_category,
               P.name AS p_name,
               R.name AS r_name
        FROM Booking B
        INNER JOIN Listing L ON B.listingId = L.id
        INNER JOIN user P ON B.providerId = P.id
        INNER JOIN user R ON B.requesterId = R.id
        WHERE (B.requesterId = ? OR B.providerId = ?) AND B.status = 'completed'
        ORDER BY B.updatedAt DESC
        LIMIT 10
      `, [userId, userId]),
      pool.query("SELECT * FROM Transaction WHERE walletId = ? AND amount > 0", [wallet.id])
    ]);

    const user = userRows[0];
    const listings = listingsRows.map(l => ({ ...l, isActive: l.isActive === 1 }));

    const sessionsHistory = bookingsRows.map(b => ({
      ...b,
      listing: { title: b.l_title, category: b.l_category },
      provider: { name: b.p_name },
      requester: { name: b.r_name }
    }));

    const creditsEarned = transactionsRows.reduce((acc, t) => acc + t.amount, 0);

    return NextResponse.json({
      user,
      balance: wallet.balance,
      creditsEarned,
      listings,
      sessionsHistory,
    });
  } catch (error) {
    console.error("Profile GET Error:", error);
    return NextResponse.json({ error: "Failed to fetch profile" }, { status: 500 });
  }
}

export async function PATCH(req) {
  const session = await getSession();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { name, department, bio } = await req.json();
    const userId = session.user.id;

    await pool.query(
      "UPDATE user SET name = ?, department = ?, bio = ?, updatedAt = NOW() WHERE id = ?",
      [name, department || null, bio || null, userId]
    );

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Profile PATCH Error:", error);
    return NextResponse.json({ error: "Failed to update profile" }, { status: 500 });
  }
}
