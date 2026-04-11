import { findBooking } from "@/features/bookings/queries";
import { getSession } from "@/lib/session";
import pool from "@/lib/db";
import { NextResponse } from "next/server";

// PATCH /api/bookings/[id] — update status
// Body: { action: "accept" | "reject" | "schedule" | "cancel", scheduledAt?: ISO string }
export async function PATCH(req, context) {
  const session = await getSession();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;

  if (!id) {
    return NextResponse.json({ error: "Booking ID is required" }, { status: 400 });
  }

  try {
    const [bookingRows] = await pool.query("SELECT * FROM Booking WHERE id = ?", [id]);
    const booking = bookingRows[0];

    if (!booking) {
      return NextResponse.json({ error: "Booking not found" }, { status: 404 });
    }

    const userId = session.user.id;
    const { action, scheduledAt } = await req.json();

    const isProvider  = booking.providerId  === userId;
    const isRequester = booking.requesterId === userId;

    if (!isProvider && !isRequester) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    let newStatus;

    switch (action) {
      case "accept":
        if (!isProvider) return NextResponse.json({ error: "Only provider can accept" }, { status: 403 });
        if (booking.status !== "requested") return NextResponse.json({ error: "Booking is not in requested state" }, { status: 400 });
        // Accepting immediately marks as "scheduled" so sessions/complete can proceed
        newStatus = "scheduled";
        break;

      case "reject":
        if (!isProvider) return NextResponse.json({ error: "Only provider can reject" }, { status: 403 });
        if (!["requested", "scheduled"].includes(booking.status)) {
          return NextResponse.json({ error: "Cannot reject booking in current state" }, { status: 400 });
        }
        newStatus = "rejected";
        break;

      case "schedule":
        if (!isProvider) return NextResponse.json({ error: "Only provider can schedule" }, { status: 403 });
        if (booking.status !== "scheduled") return NextResponse.json({ error: "Booking must be accepted first" }, { status: 400 });
        newStatus = "scheduled";
        break;

      case "cancel":
        if (!isRequester) return NextResponse.json({ error: "Only requester can cancel" }, { status: 403 });
        if (!["requested", "scheduled"].includes(booking.status)) {
          return NextResponse.json({ error: "Cannot cancel booking in current state" }, { status: 400 });
        }
        newStatus = "cancelled";
        break;

      default:
        return NextResponse.json({ error: "Invalid action" }, { status: 400 });
    }

    const updates = ["status = ?"];
    const values = [newStatus];

    if (scheduledAt) {
      updates.push("scheduledAt = ?");
      const date = new Date(scheduledAt);
      if (Number.isNaN(date.getTime())) return NextResponse.json({ error: "Invalid session date" }, { status: 400 });
      values.push(date);
    }

    updates.push("updatedAt = NOW()");
    values.push(id, booking.status);

    const [result] = await pool.query(`UPDATE Booking SET ${updates.join(", ")} WHERE id = ? AND status = ?`, values);
    if (!result.affectedRows) return NextResponse.json({ error: "Booking changed. Refresh and try again." }, { status: 409 });

    return NextResponse.json(await findBooking(pool, id));
  } catch (error) {
    console.error("Booking PATCH Error:", error);
    return NextResponse.json({ error: "Failed to update booking" }, { status: 500 });
  }
}

export async function DELETE(req, context) {
  const session = await getSession();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;

  try {
    const [rows] = await pool.query("SELECT * FROM Booking WHERE id = ?", [id]);
    if (!rows[0]) return NextResponse.json({ error: "Booking not found" }, { status: 404 });
    if (rows[0].requesterId !== session.user.id) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }
    await pool.query("DELETE FROM Booking WHERE id = ?", [id]);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Booking DELETE Error:", error);
    return NextResponse.json({ error: "Failed to delete booking" }, { status: 500 });
  }
}
