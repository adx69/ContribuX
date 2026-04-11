const bookingDetails = `
  SELECT b.*, l.id AS l_id, r.id AS r_id, p.id AS p_id, l.title AS l_title, l.creditsPerHour AS l_cph, l.category AS l_cat,
         r.name AS r_name, r.image AS r_img,
         p.name AS p_name, p.image AS p_img
  FROM Booking b
  JOIN Listing l ON l.id = b.listingId
  JOIN user r ON r.id = b.requesterId
  JOIN user p ON p.id = b.providerId`;

function toBooking(row) {
  return {
    ...row,
    listing: { id: row.listingId, title: row.l_title, creditsPerHour: row.l_cph, category: row.l_cat },
    requester: { id: row.requesterId, name: row.r_name, image: row.r_img },
    provider: { id: row.providerId, name: row.p_name, image: row.p_img },
  };
}

export async function findBooking(db, id) {
  const [[row]] = await db.execute(`${bookingDetails} WHERE b.id = ?`, [id]);
  return row ? toBooking(row) : null;
}

export async function listBookings(db, userId, role) {
  let filter = "(b.requesterId = ? OR b.providerId = ?)";
  let params = [userId, userId];
  if (role === "provider" || role === "requester") {
    filter = role === "provider" ? "b.providerId = ?" : "b.requesterId = ?";
    params = [userId];
  }
  const [rows] = await db.execute(`${bookingDetails} WHERE ${filter} ORDER BY b.createdAt DESC`, params);
  return rows.map(toBooking);
}
