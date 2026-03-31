import { listingFields } from "@/features/listings/fields";
import { getSession } from "@/lib/session";
import pool from "@/lib/db";
import { NextResponse } from "next/server";

// GET /api/listings — public list of all active listings
export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category");
  const search   = searchParams.get("search");

  let query = `
    SELECT L.*, 
           U.name AS u_name, U.image AS u_image, U.rating AS u_rating, U.department AS u_department
    FROM Listing L
    INNER JOIN user U ON L.providerId = U.id
    WHERE L.isActive = 1
  `;
  const params = [];

  if (category) {
    query += ` AND L.category = ?`;
    params.push(category);
  }

  if (search) {
    query += ` AND (L.title LIKE ? OR L.description LIKE ? OR L.category LIKE ?)`;
    const likeSearch = `%${search}%`;
    params.push(likeSearch, likeSearch, likeSearch);
  }

  query += ` ORDER BY L.createdAt DESC`;

  try {
    const [rows] = await pool.query(query, params);
    
    const listings = rows.map(row => ({
      ...row,
      isActive: row.isActive === 1,
      provider: {
        id: row.providerId,
        name: row.u_name,
        image: row.u_image,
        rating: row.u_rating,
        department: row.u_department
      }
    }));

    return NextResponse.json(listings);
  } catch (error) {
    console.error("Listings GET Error:", error);
    return NextResponse.json({ error: "Failed to fetch listings" }, { status: 500 });
  }
}

// POST /api/listings — create a new listing (auth required)
export async function POST(req) {
  const session = await getSession();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let fields;
  try {
    fields = listingFields(await req.json());
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  try {
    const { title, description, category, creditsPerHour, durationMinutes } = fields;
    const id = crypto.randomUUID();
    const providerId = session.user.id;
    
    await pool.query(
      `INSERT INTO Listing (id, title, description, category, creditsPerHour, durationMinutes, providerId, isActive, createdAt, updatedAt)
       VALUES (?, ?, ?, ?, ?, ?, ?, 1, NOW(), NOW())`,
      [id, title, description, category, creditsPerHour, durationMinutes, providerId]
    );

    const [rows] = await pool.query("SELECT * FROM Listing WHERE id = ?", [id]);
    return NextResponse.json(rows[0], { status: 201 });
  } catch (error) {
    console.error("Listings POST Error:", error);
    return NextResponse.json({ error: "Failed to create listing" }, { status: 500 });
  }
}
