import { RotateCcw, Ban } from "lucide-react";
import { EventChip } from "@/app/components/shared/EventChip";
import { useAppContext } from "@/app/context/AppContext";
import type { ContactLog } from "@/app/types";

interface ContactLogEntryProps {
  log: ContactLog;
}

export function ContactLogEntry({ log }: ContactLogEntryProps) {
  const { cancelContactLog, restoreContactLog } = useAppContext();

  const cancelTooltip = log.cancelledBy
    ? `취소자: ${log.cancelledBy} · ${log.cancelledAt ? new Date(log.cancelledAt).toLocaleDateString("ko-KR") : ""}`
    : undefined;

  return (
    <div
      className={`group flex items-start gap-3 px-3 py-2 rounded-md transition-colors ${
        log.isCancelled ? "bg-slate-50 opacity-60" : "hover:bg-slate-50"
      }`}
    >
      {/* 날짜 */}
      <span
        className={`text-xs font-medium shrink-0 w-16 pt-0.5 ${
          log.isCancelled ? "line-through text-slate-400" : "text-slate-600"
        }`}
      >
        {log.date.slice(5).replace("-", "/")}
      </span>

      {/* 행사 칩 + 메모 */}
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap gap-1 mb-0.5">
          {log.events.length === 0 ? (
            <span className="text-xs text-muted-foreground italic">행사 미지정</span>
          ) : (
            log.events.map((ev) => (
              <EventChip
                key={ev}
                label={ev}
                colour="amber"
                className={log.isCancelled ? "line-through opacity-60" : ""}
              />
            ))
          )}
        </div>
        {log.note && (
          <p
            className={`text-xs mt-0.5 ${
              log.isCancelled ? "line-through text-slate-400" : "text-slate-500"
            }`}
          >
            {log.note}
          </p>
        )}
      </div>

      {/* 기록자 */}
      <span className="text-xs text-slate-400 shrink-0 pt-0.5">{log.recordedBy}</span>

      {/* 취소/복원 버튼 */}
      <div className="shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
        {log.isCancelled ? (
          <button
            type="button"
            title={cancelTooltip}
            onClick={() => restoreContactLog(log.id)}
            className="p-1 rounded hover:bg-green-100 text-green-600 transition-colors"
          >
            <RotateCcw className="w-3 h-3" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => cancelContactLog(log.id)}
            className="p-1 rounded hover:bg-red-100 text-red-400 transition-colors"
          >
            <Ban className="w-3 h-3" />
          </button>
        )}
      </div>
    </div>
  );
}
