import { getWallet } from "@/features/wallet/wallet";
import { getSession } from "@/lib/session";
import pool from "@/lib/db";
import { NextResponse } from "next/server";

// GET /api/dashboard — aggregate data for the logged-in user's dashboard
export async function GET() {
  const session = await getSession();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const userId = session.user.id;

  try {
    const wallet = await getWallet(userId);

    const [[user]] = await pool.query(
      "SELECT name, image, department, rating, totalSessions FROM user WHERE id = ?",
      [userId]
    );

    const [activeListingsRows] = await pool.query(`
      SELECT L.*, (SELECT COUNT(*) FROM Booking B WHERE B.listingId = L.id) AS bookingCount 
      FROM Listing L 
      WHERE L.providerId = ? AND L.isActive = 1 
      ORDER BY L.createdAt DESC
    `, [userId]);

    const activeListings = activeListingsRows.map(l => ({ ...l, _count: { bookings: l.bookingCount } }));

    const [pendingBookingsRows] = await pool.query(`
      SELECT B.*, 
             R.id AS r_id, R.name AS r_name, R.image AS r_image,
             L.title AS l_title, L.creditsPerHour AS l_cph
      FROM Booking B
      INNER JOIN user R ON B.requesterId = R.id
      INNER JOIN Listing L ON B.listingId = L.id
      WHERE B.providerId = ? AND B.status = 'requested'
      ORDER BY B.createdAt DESC
    `, [userId]);
    
    const pendingBookings = pendingBookingsRows.map(b => ({
      ...b,
      requester: { id: b.r_id, name: b.r_name, image: b.r_image },
      listing: { title: b.l_title, creditsPerHour: b.l_cph }
    }));

    const [recentTransactions] = await pool.query(
      "SELECT * FROM Transaction WHERE walletId = ? ORDER BY createdAt DESC LIMIT 5",
      [wallet.id]
    );

    return NextResponse.json({
      user,
      balance: wallet.balance,
      activeListings,
      pendingBookings,
      recentTransactions,
    });
  } catch (error) {
    console.error("Dashboard DB Error:", error);
    return NextResponse.json({ error: "Failed to fetch dashboard" }, { status: 500 });
  }
}
