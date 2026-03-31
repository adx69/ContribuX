import { listingFields } from "@/features/listings/fields";
import { getSession } from "@/lib/session";
import pool from "@/lib/db";
import { NextResponse } from "next/server";

// PATCH /api/listings/[id] — edit listing (owner only)
export async function PATCH(req, context) {
  const session = await getSession();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;

  try {
    const [rows] = await pool.query("SELECT providerId FROM Listing WHERE id = ?", [id]);
    if (rows.length === 0) return NextResponse.json({ error: "Not found" }, { status: 404 });
    if (rows[0].providerId !== session.user.id) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

    let fields;
    try {
      fields = listingFields(await req.json(), true);
    } catch (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
    const updates = Object.keys(fields).map(key => `${key} = ?`);
    const values = Object.values(fields);
    if (updates.length > 0) {
      updates.push("updatedAt = NOW()");
      values.push(id);
      await pool.query(`UPDATE Listing SET ${updates.join(", ")} WHERE id = ?`, values);
    }
    
    const [updatedRows] = await pool.query("SELECT * FROM Listing WHERE id = ?", [id]);
    const updated = updatedRows[0];
    return NextResponse.json({ ...updated, isActive: updated.isActive === 1 });
  } catch (error) {
    console.error("Listing PATCH Error:", error);
    return NextResponse.json({ error: "Failed to update listing" }, { status: 500 });
  }
}

// DELETE /api/listings/[id] — soft delete listing (owner only)
export async function DELETE(req, context) {
  const session = await getSession();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;

  try {
    const [rows] = await pool.query("SELECT providerId FROM Listing WHERE id = ?", [id]);
    if (rows.length === 0) return NextResponse.json({ error: "Not found" }, { status: 404 });
    if (rows[0].providerId !== session.user.id) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

    await pool.query("UPDATE Listing SET isActive = 0, updatedAt = NOW() WHERE id = ?", [id]);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Listing DELETE Error:", error);
    return NextResponse.json({ error: "Failed to delete listing" }, { status: 500 });
  }
}
