import { useState } from "react";
import { ChevronDown, ChevronRight, RotateCcw, Ban } from "lucide-react";
import { EventChip } from "@/app/components/shared/EventChip";
import { ContactLogEntry } from "./ContactLogEntry";
import { AddContactLogPopover } from "./AddContactLogPopover";
import { useAppContext } from "@/app/context/AppContext";
import type { Campaign, Counterpart, ContactLog } from "@/app/types";

interface CounterpartRowProps {
  index: number;
  campaign: Campaign;
  counterpart: Counterpart;
  logs: ContactLog[];
}

export function CounterpartRow({ index, campaign, counterpart, logs }: CounterpartRowProps) {
  const { cancelCounterpart, restoreCounterpart, updateCounterpart } = useAppContext();
  const [expanded, setExpanded] = useState(false);
  const [editingNote, setEditingNote] = useState(false);
  const [noteValue, setNoteValue] = useState(counterpart.note ?? "");

  const activeLogs = logs.filter((l) => !l.isCancelled);
  const allLogs = logs; // 취소된 것 포함

  // 연결된 모든 행사 (중복 제거, 취소된 로그 제외)
  const allEvents = [...new Set(activeLogs.flatMap((l) => l.events))];

  // 최근 컨택일
  const latestDate = activeLogs.length > 0
    ? activeLogs.reduce((a, b) => (a.date > b.date ? a : b)).date
    : null;

  const cancelTooltip = counterpart.cancelledBy
    ? `취소자: ${counterpart.cancelledBy} · ${counterpart.cancelledAt ? new Date(counterpart.cancelledAt).toLocaleDateString("ko-KR") : ""}`
    : undefined;

  function commitNote() {
    updateCounterpart(counterpart.id, { note: noteValue.trim() || undefined });
    setEditingNote(false);
  }

  return (
    <>
      {/* 상대처 행 */}
      <tr
        className={`group border-b border-slate-100 transition-colors ${
          counterpart.isCancelled ? "bg-slate-50" : "hover:bg-slate-50/60"
        }`}
      >
        {/* # */}
        <td className="w-10 px-3 py-2.5 text-center text-xs text-slate-400">{index + 1}</td>

        {/* 펼치기 + 상대처명 */}
        <td className="px-3 py-2.5">
          <button
            type="button"
            onClick={() => !counterpart.isCancelled && setExpanded((v) => !v)}
            className="flex items-center gap-1.5 text-left w-full"
            disabled={counterpart.isCancelled}
          >
            {expanded ? (
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            ) : (
              <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            )}
            <span
              className={`text-sm font-medium ${
                counterpart.isCancelled ? "line-through text-slate-400" : "text-slate-800"
              }`}
            >
              {counterpart.name}
            </span>
            {counterpart.type && (
              <span className="text-xs text-slate-400 ml-1">({counterpart.type})</span>
            )}
          </button>
        </td>

        {/* 컨택 횟수 */}
        <td className="px-3 py-2.5 text-center">
          {activeLogs.length > 0 ? (
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-slate-200 text-slate-700 text-xs font-bold">
              {activeLogs.length}
            </span>
          ) : (
            <span className="text-xs text-slate-300">—</span>
          )}
        </td>

        {/* 연결된 행사 칩 */}
        <td className="px-3 py-2.5">
          <div className="flex flex-wrap gap-1">
            {allEvents.length === 0 ? (
              <span className="text-xs text-slate-300">—</span>
            ) : (
              allEvents.map((ev) => (
                <EventChip key={ev} label={ev} colour="amber" />
              ))
            )}
          </div>
        </td>

        {/* 최근 컨택일 */}
        <td className="px-3 py-2.5 text-xs text-slate-500">
          {latestDate
            ? new Date(latestDate).toLocaleDateString("ko-KR", { month: "short", day: "numeric" })
            : <span className="text-slate-300">—</span>}
        </td>

        {/* 비고 */}
        <td className="px-3 py-2.5 min-w-[120px]">
          {editingNote ? (
            <input
              autoFocus
              value={noteValue}
              onChange={(e) => setNoteValue(e.target.value)}
              onBlur={commitNote}
              onKeyDown={(e) => { if (e.key === "Enter") commitNote(); if (e.key === "Escape") { setNoteValue(counterpart.note ?? ""); setEditingNote(false); } }}
              className="w-full text-xs border border-slate-300 rounded px-1.5 py-0.5 focus:outline-none focus:ring-1 focus:ring-slate-400"
            />
          ) : (
            <span
              onClick={() => !counterpart.isCancelled && setEditingNote(true)}
              className={`block text-xs cursor-text min-h-[1rem] ${
                counterpart.note ? "text-slate-600" : "text-slate-300 italic"
              } ${counterpart.isCancelled ? "line-through" : ""}`}
            >
              {counterpart.note || "메모 추가..."}
            </span>
          )}
        </td>

        {/* 취소/복원 액션 */}
        <td className="px-2 py-2.5 w-8">
          <div className="opacity-0 group-hover:opacity-100 transition-opacity flex justify-center">
            {counterpart.isCancelled ? (
              <button
                type="button"
                title={cancelTooltip}
                onClick={() => restoreCounterpart(counterpart.id)}
                className="p-1 rounded hover:bg-green-100 text-green-600"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => cancelCounterpart(counterpart.id)}
                className="p-1 rounded hover:bg-red-100 text-red-400"
              >
                <Ban className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </td>
      </tr>

      {/* 펼쳐진 컨택 로그 */}
      {expanded && (
        <tr className="border-b border-slate-100 bg-slate-50/40">
          <td colSpan={7} className="px-6 py-2">
            <div className="space-y-0.5">
              {allLogs.length === 0 ? (
                <p className="text-xs text-slate-400 py-1">아직 컨택 기록이 없습니다.</p>
              ) : (
                [...allLogs]
                  .sort((a, b) => a.date.localeCompare(b.date))
                  .map((log) => <ContactLogEntry key={log.id} log={log} />)
              )}
            </div>
            <div className="mt-2 mb-1">
              <AddContactLogPopover
                campaignId={campaign.id}
                counterpartId={counterpart.id}
                seriesIds={campaign.seriesIds}
              />
            </div>
          </td>
        </tr>
      )}
    </>
  );
}
