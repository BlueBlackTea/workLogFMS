import { useState } from "react";
import { Plus, X } from "lucide-react";
import { useAppContext } from "@/app/context/AppContext";

export function EventMasterPanel() {
  const { events, addEvent, removeEvent } = useAppContext();
  const [inputValue, setInputValue] = useState("");

  function handleAdd() {
    const trimmed = inputValue.trim();
    if (!trimmed) return;
    addEvent(trimmed);
    setInputValue("");
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter") handleAdd();
  }

  return (
    <div className="bg-white border border-slate-200 rounded-lg px-4 py-3">
      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
        행사 목록 관리
      </p>
      <div className="flex flex-wrap gap-2 mb-2">
        {events.map((ev) => (
          <span
            key={ev.id}
            className="inline-flex items-center gap-1 px-2.5 py-1 bg-slate-100 text-slate-700 border border-slate-200 rounded-full text-xs font-medium"
          >
            {ev.name}
            <button
              type="button"
              onClick={() => removeEvent(ev.id)}
              className="ml-0.5 rounded-full hover:bg-slate-300 p-0.5 transition-colors"
              aria-label={`${ev.name} 삭제`}
            >
              <X className="w-3 h-3" />
            </button>
          </span>
        ))}
        {events.length === 0 && (
          <span className="text-xs text-slate-400">등록된 행사가 없습니다</span>
        )}
      </div>
      <div className="flex gap-2">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="새 행사명 입력"
          className="flex-1 text-sm px-3 py-1.5 border border-slate-200 rounded-md outline-none focus:border-slate-400 transition-colors bg-slate-50"
        />
        <button
          type="button"
          onClick={handleAdd}
          className="inline-flex items-center gap-1 px-3 py-1.5 bg-slate-700 text-white text-xs font-medium rounded-md hover:bg-slate-800 transition-colors"
        >
          <Plus className="w-3.5 h-3.5" />
          추가
        </button>
      </div>
    </div>
  );
}
