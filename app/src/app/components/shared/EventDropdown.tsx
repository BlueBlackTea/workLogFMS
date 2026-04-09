import { useState } from "react";
import { Check, Plus } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/app/components/ui/popover";
import { useAppContext } from "@/app/context/AppContext";

interface EventDropdownProps {
  selectedEvents: string[];           // 현재 선택된 행사명 배열
  onToggle: (eventName: string) => void; // 행사 추가/제거 콜백
}

export function EventDropdown({ selectedEvents, onToggle }: EventDropdownProps) {
  const { events } = useAppContext();
  const [open, setOpen] = useState(false);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          className="inline-flex items-center justify-center w-5 h-5 rounded-full border border-dashed border-slate-400 text-slate-400 hover:border-slate-600 hover:text-slate-600 transition-colors"
          aria-label="행사 추가"
        >
          <Plus className="w-3 h-3" />
        </button>
      </PopoverTrigger>
      <PopoverContent
        className="w-56 p-1"
        align="start"
        avoidCollisions
        collisionPadding={8}
      >
        {events.length === 0 ? (
          <p className="text-xs text-slate-400 px-2 py-1.5">등록된 행사가 없습니다</p>
        ) : (
          events.map((ev) => {
            const isSelected = selectedEvents.includes(ev.name);
            return (
              <button
                key={ev.id}
                type="button"
                className="w-full flex items-center gap-2 px-2 py-1.5 rounded text-sm hover:bg-slate-100 transition-colors text-left"
                onClick={() => {
                  onToggle(ev.name);
                  setOpen(false);
                }}
              >
                <span className={`flex-shrink-0 w-4 h-4 rounded border flex items-center justify-center ${isSelected ? "bg-slate-700 border-slate-700" : "border-slate-300"}`}>
                  {isSelected && <Check className="w-3 h-3 text-white" />}
                </span>
                <span className="truncate">{ev.name}</span>
              </button>
            );
          })
        )}
      </PopoverContent>
    </Popover>
  );
}
