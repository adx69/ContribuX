const textFields = ["title", "description", "category"];

export function listingFields(body, partial = false) {
  if (!body || typeof body !== "object" || Array.isArray(body)) throw new Error("Expected listing details");
  const fields = {};
  for (const field of textFields) {
    if (partial && body[field] === undefined) continue;
    const value = body[field];
    if (typeof value !== "string" || !value.trim()) throw new Error(`Enter a ${field}`);
    if (field !== "description" && value.trim().length > 255) throw new Error(`${field} is too long`);
    fields[field] = value.trim();
  }
  for (const [field, fallback] of [["creditsPerHour", 1], ["durationMinutes", 60]]) {
    if (partial && body[field] === undefined) continue;
    const raw = body[field] === undefined ? fallback : body[field];
    const value = Number(raw);
    if (!["number", "string"].includes(typeof raw) || !Number.isFinite(value) || value <= 0) {
      throw new Error(`Enter a positive number for ${field}`);
    }
    if (field === "durationMinutes" && (!Number.isInteger(value) || value > 2147483647)) {
      throw new Error("Enter a whole number of minutes");
    }
    fields[field] = value;
  }
  if (partial && body.isActive !== undefined) {
    if (typeof body.isActive !== "boolean") throw new Error("isActive must be true or false");
    fields.isActive = body.isActive;
  }
  return fields;
}
