import { getSession } from "@/lib/session";
import { completeSession, SessionError } from "@/features/wallet/complete-session";

export async function POST(request) {
  const session = await getSession();
  if (!session?.user) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const body = await request.json().catch(() => null);
  if (typeof body?.bookingId !== "string" || !body.bookingId.trim()) {
    return Response.json({ error: "bookingId is required" }, { status: 400 });
  }
  try {
    return Response.json(await completeSession(body.bookingId, session.user.id));
  } catch (error) {
    if (error instanceof SessionError) return Response.json({ error: error.message }, { status: error.status });
    console.error("Session transfer failed", error);
    return Response.json({ error: "Failed to complete session credit transfer" }, { status: 500 });
  }
}
