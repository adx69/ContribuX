import { motion } from "framer-motion";
import { CheckCircle2, XCircle, Clock, Loader2, AlertCircle } from "lucide-react";

const STATUS_STYLES = {
  requested:  { color: "text-amber-500",  bg: "bg-amber-500/10",  label: "Pending"   },
  scheduled:  { color: "text-blue-500",   bg: "bg-blue-500/10",   label: "Scheduled" },
  completed:  { color: "text-green-500",  bg: "bg-green-500/10",  label: "Completed" },
  rejected:   { color: "text-red-500",    bg: "bg-red-500/10",    label: "Rejected"  },
  cancelled:  { color: "text-gray-500",   bg: "bg-gray-500/10",   label: "Cancelled" },
};

function StatusBadge({ status }) {
  const s = STATUS_STYLES[status] || STATUS_STYLES.requested;
  return (
    <span className={`inline-flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-widest px-2.5 py-1 rounded-full ${s.bg} ${s.color}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${s.bg.replace("/10", "")} bg-current`} />
      {s.label}
    </span>
  );
}

export default function BookingCard({ booking, role, onAction, loadingId }) {
  const isLoading = loadingId === booking.id;
  const isProvider = role === "teaching";
  const creditCost = (booking.listing?.creditsPerHour || 1) * ((booking.durationMinutes || 60) / 60);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      className="bg-card border border-border/50 rounded-2xl p-6 space-y-4 hover:shadow-md transition-shadow"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-full bg-secondary flex items-center justify-center font-serif font-bold text-lg border border-border shrink-0">
            {isProvider
              ? booking.requester?.name?.charAt(0) ?? "?"
              : booking.provider?.name?.charAt(0) ?? "?"}
          </div>
          <div>
            <p className="font-bold text-foreground leading-tight">
              {isProvider ? booking.requester?.name : booking.provider?.name}
            </p>
            <p className="text-xs text-muted-foreground font-mono mt-0.5">
              {isProvider ? "Wants to learn from you" : "Your teacher"}
            </p>
          </div>
        </div>
        <StatusBadge status={booking.status} />
      </div>

      <div className="bg-secondary/40 rounded-xl p-4 space-y-1.5">
        <p className="font-serif font-bold text-foreground">{booking.listing?.title}</p>
        <div className="flex items-center gap-4 text-xs font-mono text-muted-foreground">
          <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{booking.durationMinutes ?? 60} min</span>
          <span className="flex items-center gap-1 font-bold text-foreground">
            {creditCost.toFixed(2)} credits
          </span>
          {booking.scheduledAt && (
            <span>{new Date(booking.scheduledAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</span>
          )}
        </div>
        {booking.notes && (
          <p className="text-xs text-muted-foreground italic border-t border-border/50 pt-2 mt-2">
            &ldquo;{booking.notes}&rdquo;
          </p>
        )}
      </div>

      {isLoading ? (
        <div className="flex justify-center py-2">
          <Loader2 className="w-5 h-5 animate-spin text-muted-foreground" />
        </div>
      ) : (
        <div className="flex gap-3 flex-wrap">
          {isProvider && booking.status === "requested" && (
            <>
              <button
                onClick={() => onAction(booking.id, "accept")}
                className="flex-1 bg-primary text-primary-foreground text-xs font-bold py-2.5 rounded-xl hover:opacity-90 active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4" /> Accept
              </button>
              <button
                onClick={() => onAction(booking.id, "reject")}
                className="flex-1 text-destructive text-xs font-bold py-2.5 rounded-xl border border-destructive/30 hover:bg-destructive hover:text-white active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                <XCircle className="w-4 h-4" /> Decline
              </button>
            </>
          )}

          {isProvider && booking.status === "scheduled" && (
            <button
              onClick={() => onAction(booking.id, "complete")}
              className="flex-1 bg-green-600 text-white text-xs font-bold py-2.5 rounded-xl hover:bg-green-700 active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4" /> Mark Complete & Transfer Credits
            </button>
          )}

          {!isProvider && ["requested", "scheduled"].includes(booking.status) && (
            <button
              onClick={() => onAction(booking.id, "cancel")}
              className="flex-1 text-muted-foreground text-xs font-bold py-2.5 rounded-xl border border-border hover:border-destructive hover:text-destructive active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              <XCircle className="w-4 h-4" /> Cancel Request
            </button>
          )}

          {booking.status === "completed" && (
            <div className="w-full flex items-center justify-center gap-2 text-green-500 text-xs font-mono font-bold py-2">
              <CheckCircle2 className="w-4 h-4" />
              Session complete! Credits transferred.
            </div>
          )}

          {["rejected", "cancelled"].includes(booking.status) && (
            <div className="w-full flex items-center justify-center gap-2 text-muted-foreground text-xs font-mono py-2">
              <AlertCircle className="w-4 h-4" />
              This booking is no longer active.
            </div>
          )}
        </div>
      )}
    </motion.div>
  );
}
