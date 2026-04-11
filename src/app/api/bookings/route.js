import { getSession } from "@/lib/session";
import pool from "@/lib/db";
import { inTransaction } from "@/lib/transaction";
import { findBooking, listBookings } from "@/features/bookings/queries";

export async function POST(request) {
  const session = await getSession();
  if (!session?.user) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json().catch(() => null);
  if (typeof body?.listingId !== "string" || !body.listingId.trim()) {
    return Response.json({ error: "listingId is required" }, { status: 400 });
  }
  if (body.notes != null && typeof body.notes !== "string") {
    return Response.json({ error: "Booking notes must be text" }, { status: 400 });
  }
  const { listingId, notes } = body;
  const userId = session.user.id;
  try {
    return await inTransaction(async db => {
      const [[listing]] = await db.execute("SELECT * FROM Listing WHERE id = ? AND isActive = 1 FOR UPDATE", [listingId]);
      if (!listing) return Response.json({ error: "Listing not found or inactive" }, { status: 404 });
      if (listing.providerId === userId) return Response.json({ error: "Cannot book your own listing" }, { status: 400 });

      const [[existing]] = await db.execute(
        "SELECT id FROM Booking WHERE listingId = ? AND requesterId = ? AND status IN ('requested', 'accepted', 'scheduled') LIMIT 1",
        [listingId, userId]
      );
      if (existing) return Response.json({ error: "You already have an active booking for this listing" }, { status: 409 });

      const id = crypto.randomUUID();
      await db.execute(
        "INSERT INTO Booking (id, listingId, requesterId, providerId, durationMinutes, notes) VALUES (?, ?, ?, ?, ?, ?)",
        [id, listingId, userId, listing.providerId, listing.durationMinutes, notes || null]
      );
      return Response.json(await findBooking(db, id), { status: 201 });
    });
  } catch (error) {
    console.error("Booking request failed", error);
    return Response.json({ error: "Failed to create booking" }, { status: 500 });
  }
}

export async function GET(request) {
  const session = await getSession();
  if (!session?.user) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const role = new URL(request.url).searchParams.get("role");
  try {
    return Response.json(await listBookings(pool, session.user.id, role));
  } catch (error) {
    console.error("Booking lookup failed", error);
    return Response.json({ error: "Failed to fetch bookings" }, { status: 500 });
  }
}
