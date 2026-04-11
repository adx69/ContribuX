import { inTransaction } from "@/lib/transaction";
import { getWallet } from "./wallet";

export class SessionError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

export function completeSession(bookingId, userId) {
  return inTransaction(async db => {
    const [[booking]] = await db.execute(
      `SELECT b.status, b.providerId, b.requesterId, b.durationMinutes, l.title, l.creditsPerHour
       FROM Booking b JOIN Listing l ON l.id = b.listingId
       WHERE b.id = ? FOR UPDATE`,
      [bookingId]
    );
    if (!booking) throw new SessionError(404, "Booking not found");
    if (booking.providerId !== userId) throw new SessionError(403, "Only the provider can complete a session");
    if (booking.status !== "scheduled") throw new SessionError(400, "The session must be scheduled first");

    const amount = booking.creditsPerHour * booking.durationMinutes / 60;
    if (!Number.isFinite(amount) || amount <= 0) throw new SessionError(400, "Invalid session cost");

    // Opposite-direction transfers acquire both wallet locks in the same order.
    const wallets = new Map();
    for (const id of [booking.requesterId, booking.providerId].sort()) {
      wallets.set(id, await getWallet(id, db));
    }
    const learner = wallets.get(booking.requesterId);
    const teacher = wallets.get(booking.providerId);
    if (learner.balance < amount) throw new SessionError(402, "Insufficient credits for this session");

    await db.execute("UPDATE Wallet SET balance = balance - ? WHERE id = ?", [amount, learner.id]);
    await db.execute("UPDATE Wallet SET balance = balance + ? WHERE id = ?", [amount, teacher.id]);
    await db.execute(
      `INSERT INTO Transaction (id, walletId, amount, type, description, bookingId)
       VALUES (UUID(), ?, ?, 'debit', ?, ?), (UUID(), ?, ?, 'credit', ?, ?)`,
      [learner.id, -amount, booking.title, bookingId, teacher.id, amount, booking.title, bookingId]
    );
    await db.execute("UPDATE Booking SET status = 'completed' WHERE id = ?", [bookingId]);
    await db.execute("UPDATE user SET totalSessions = totalSessions + 1 WHERE id IN (?, ?)", [booking.requesterId, booking.providerId]);
    const [balances] = await db.execute("SELECT id, balance FROM Wallet WHERE id IN (?, ?)", [learner.id, teacher.id]);
    const byId = new Map(balances.map(row => [row.id, row.balance]));
    return { success: true, creditTransferred: amount, learnerBalance: byId.get(learner.id), teacherBalance: byId.get(teacher.id) };
  });
}
