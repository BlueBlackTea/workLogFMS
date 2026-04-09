import { useState } from "react";
import { Plus } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/app/components/ui/popover";
import { SeriesEventCombobox } from "@/app/components/shared/SeriesEventCombobox";
import { useAppContext } from "@/app/context/AppContext";

interface AddContactLogPopoverProps {
  campaignId: string;
  counterpartId: string;
  seriesIds: string[]; // 캠페인에 연결된 시리즈 목록
}

export function AddContactLogPopover({
  campaignId,
  counterpartId,
  seriesIds,
}: AddContactLogPopoverProps) {
  const { addContactLog } = useAppContext();
  const [open, setOpen] = useState(false);
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [selectedEvents, setSelectedEvents] = useState<string[]>([]);
  const [note, setNote] = useState("");

  function handleSave() {
    if (!date) return;
    addContactLog(campaignId, counterpartId, date, selectedEvents, note.trim() || undefined);
    setDate(new Date().toISOString().slice(0, 10));
    setSelectedEvents([]);
    setNote("");
    setOpen(false);
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-slate-700 px-2 py-1 rounded hover:bg-slate-100 transition-colors"
        >
          <Plus className="w-3 h-3" />
          컨택 추가
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-80 p-4" align="start">
        <p className="text-sm font-medium text-slate-800 mb-3">컨택 기록 추가</p>

        <div className="space-y-3">
          {/* 날짜 */}
          <div>
            <label className="text-xs text-muted-foreground block mb-1">날짜 *</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full rounded-md border border-input bg-background px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-ring"
            />
          </div>

          {/* 행사 다중선택 */}
          <div>
            <label className="text-xs text-muted-foreground block mb-1">언급한 행사</label>
            <SeriesEventCombobox
              seriesIds={seriesIds}
              selectedEvents={selectedEvents}
              onChange={setSelectedEvents}
              placeholder="행사 선택 (선택사항)"
            />
          </div>

          {/* 메모 */}
          <div>
            <label className="text-xs text-muted-foreground block mb-1">메모</label>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="특이사항, 반응 등..."
              rows={2}
              className="w-full rounded-md border border-input bg-background px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-ring resize-none"
            />
          </div>

          <div className="flex gap-2 pt-1">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="flex-1 rounded-md border border-input bg-background px-3 py-1.5 text-sm hover:bg-accent transition-colors"
            >
              취소
            </button>
            <button
              type="button"
              onClick={handleSave}
              disabled={!date}
              className="flex-1 rounded-md bg-slate-800 text-white px-3 py-1.5 text-sm hover:bg-slate-700 transition-colors disabled:opacity-50"
            >
              저장
            </button>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
