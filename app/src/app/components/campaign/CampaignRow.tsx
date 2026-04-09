import { useState } from "react";
import { Undo2, Ban } from "lucide-react";
import type { CampaignRow as CampaignRowType, EventEntry } from "@/app/types";
import { EventChip } from "@/app/components/shared/EventChip";
import { EventDropdown } from "@/app/components/shared/EventDropdown";
import { useAppContext } from "@/app/context/AppContext";

interface CampaignRowProps {
  row: CampaignRowType;
  index: number;
  onUpdate: (id: string, patch: Partial<CampaignRowType>) => void;
}

function formatDateTime(iso: string) {
  try {
    const d = new Date(iso);
    const pad = (n: number) => String(n).padStart(2, "0");
    return `${d.getFullYear()}.${pad(d.getMonth() + 1)}.${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  } catch {
    return iso;
  }
}

export function CampaignRow({ row, index, onUpdate }: CampaignRowProps) {
  const { currentUser } = useAppContext();
  const [editingField, setEditingField] = useState<"counterpart" | "note" | null>(null);
  const [draftCounterpart, setDraftCounterpart] = useState(row.counterpart);
  const [draftNote, setDraftNote] = useState(row.note);
  const [hovered, setHovered] = useState(false);

  function commit() {
    onUpdate(row.id, { counterpart: draftCounterpart, note: draftNote });
    setEditingField(null);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter") commit();
    if (e.key === "Escape") {
      setDraftCounterpart(row.counterpart);
      setDraftNote(row.note);
      setEditingField(null);
    }
  }

  function handleToggleEvent(eventName: string) {
    const existing = row.events.find((e) => e.eventName === eventName);
    if (existing) {
      onUpdate(row.id, { events: row.events.filter((e) => e.eventName !== eventName) });
    } else {
      const newEntry: EventEntry = {
        eventName,
        addedAt: new Date().toISOString(),
        addedBy: currentUser.id,
      };
      onUpdate(row.id, { events: [...row.events, newEntry] });
    }
  }

  function handleCancel() {
    onUpdate(row.id, {
      isCancelled: true,
      cancelledBy: currentUser.id,
      cancelledAt: new Date().toISOString(),
    });
  }

  function handleRestore() {
    onUpdate(row.id, { isCancelled: false, cancelledBy: undefined, cancelledAt: undefined });
  }

  const cancelled = row.isCancelled;
  const cancelTooltip = cancelled && row.cancelledBy
    ? `취소자: ${row.cancelledBy} · ${formatDateTime(row.cancelledAt ?? "")}`
    : undefined;

  return (
    <tr
      className={`group border-b border-slate-100 transition-colors ${
        cancelled ? "bg-slate-50" : "hover:bg-slate-50/60"
      }`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* # */}
      <td className="w-10 text-center text-xs text-slate-400 py-2 px-3 select-none">
        {index + 1}
      </td>

      {/* 상대처 */}
      <td className="py-2 px-3 min-w-[160px]">
        {editingField === "counterpart" && !cancelled ? (
          <input
            autoFocus
            type="text"
            value={draftCounterpart}
            onChange={(e) => setDraftCounterpart(e.target.value)}
            onBlur={commit}
            onKeyDown={handleKeyDown}
            className="w-full text-sm px-2 py-1 border border-slate-300 rounded outline-none focus:border-slate-500"
          />
        ) : (
          <span
            onClick={() => !cancelled && setEditingField("counterpart")}
            title={cancelTooltip}
            className={`block text-sm cursor-text min-h-[1.5rem] ${
              cancelled ? "line-through text-slate-400" : "text-slate-800 hover:text-slate-600"
            }`}
          >
            {row.counterpart || <span className="text-slate-300 italic">상대처 입력</span>}
          </span>
        )}
      </td>

      {/* 행사 칩 */}
      <td className="py-2 px-3">
        <div className="flex flex-wrap items-center gap-1">
          {row.events.map((entry) => (
            <EventChip
              key={entry.eventName}
              label={entry.eventName}
              tooltip={`추가자: ${entry.addedBy} · ${formatDateTime(entry.addedAt)}`}
              onRemove={cancelled ? undefined : () => handleToggleEvent(entry.eventName)}
              colour="amber"
            />
          ))}
          {!cancelled && (
            <EventDropdown
              selectedEvents={row.events.map((e) => e.eventName)}
              onToggle={handleToggleEvent}
            />
          )}
        </div>
      </td>

      {/* 비고 */}
      <td className="py-2 px-3 min-w-[160px]">
        {editingField === "note" && !cancelled ? (
          <input
            autoFocus
            type="text"
            value={draftNote}
            onChange={(e) => setDraftNote(e.target.value)}
            onBlur={commit}
            onKeyDown={handleKeyDown}
            className="w-full text-sm px-2 py-1 border border-slate-300 rounded outline-none focus:border-slate-500"
          />
        ) : (
          <span
            onClick={() => !cancelled && setEditingField("note")}
            className={`block text-sm cursor-text min-h-[1.5rem] ${
              cancelled ? "line-through text-slate-400" : "text-slate-600 hover:text-slate-500"
            }`}
          >
            {row.note || <span className="text-slate-300">—</span>}
          </span>
        )}
      </td>

      {/* 액션 */}
      <td className="py-2 px-3 w-16 text-right">
        {hovered && (
          cancelled ? (
            <button
              type="button"
              onClick={handleRestore}
              title="복원"
              className="inline-flex items-center gap-1 text-xs text-blue-500 hover:text-blue-700 transition-colors"
            >
              <Undo2 className="w-3.5 h-3.5" />
              복원
            </button>
          ) : (
            <button
              type="button"
              onClick={handleCancel}
              title="취소 처리"
              className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-red-500 transition-colors"
            >
              <Ban className="w-3.5 h-3.5" />
              취소
            </button>
          )
        )}
      </td>
    </tr>
  );
}
