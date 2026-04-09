import { useState } from "react";
import { Check, ChevronsUpDown } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/app/components/ui/popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/app/components/ui/command";
import { cn } from "@/app/components/ui/utils";
import { useAppContext } from "@/app/context/AppContext";

interface SeriesEventComboboxProps {
  /** 표시할 시리즈 ID 목록 (빈 배열이면 전체 표시) */
  seriesIds: string[];
  /** 현재 선택된 행사 이름 목록 */
  selectedEvents: string[];
  onChange: (events: string[]) => void;
  placeholder?: string;
  disabled?: boolean;
}

export function SeriesEventCombobox({
  seriesIds,
  selectedEvents,
  onChange,
  placeholder = "행사 선택",
  disabled = false,
}: SeriesEventComboboxProps) {
  const { eventSeries, events } = useAppContext();
  const [open, setOpen] = useState(false);

  // 표시할 시리즈 필터링
  const visibleSeries = seriesIds.length === 0
    ? eventSeries
    : eventSeries.filter((s) => seriesIds.includes(s.id));

  // 시리즈별 행사 그룹
  const grouped = visibleSeries.map((series) => ({
    series,
    events: events.filter((e) => e.seriesId === series.id),
  })).filter((g) => g.events.length > 0);

  function toggle(eventName: string) {
    if (selectedEvents.includes(eventName)) {
      onChange(selectedEvents.filter((e) => e !== eventName));
    } else {
      onChange([...selectedEvents, eventName]);
    }
  }

  const label =
    selectedEvents.length === 0
      ? placeholder
      : selectedEvents.length === 1
      ? selectedEvents[0]
      : `${selectedEvents[0]} 외 ${selectedEvents.length - 1}개`;

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          disabled={disabled}
          className={cn(
            "flex w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm shadow-sm text-left",
            "hover:bg-accent focus:outline-none focus:ring-1 focus:ring-ring",
            disabled && "opacity-50 cursor-not-allowed",
            selectedEvents.length === 0 ? "text-muted-foreground" : "text-foreground"
          )}
        >
          <span className="truncate">{label}</span>
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-80 p-0" align="start">
        <Command>
          <CommandInput placeholder="행사명 검색..." />
          <CommandList>
            <CommandEmpty>결과가 없습니다.</CommandEmpty>
            {grouped.map(({ series, events: evts }) => (
              <CommandGroup key={series.id} heading={series.name}>
                {evts.map((ev) => {
                  const isSelected = selectedEvents.includes(ev.name);
                  return (
                    <CommandItem
                      key={ev.id}
                      value={`${series.name} ${ev.name}`}
                      onSelect={() => toggle(ev.name)}
                      className="cursor-pointer"
                    >
                      <Check
                        className={cn(
                          "mr-2 h-4 w-4",
                          isSelected ? "opacity-100" : "opacity-0"
                        )}
                      />
                      <span className="flex-1">{ev.name}</span>
                      {ev.date && (
                        <span className="text-xs text-muted-foreground ml-2">
                          {ev.date}
                        </span>
                      )}
                    </CommandItem>
                  );
                })}
              </CommandGroup>
            ))}
          </CommandList>
        </Command>
        {selectedEvents.length > 0 && (
          <div className="border-t px-3 py-2 flex items-center justify-between">
            <span className="text-xs text-muted-foreground">
              {selectedEvents.length}개 선택됨
            </span>
            <button
              type="button"
              onClick={() => onChange([])}
              className="text-xs text-destructive hover:underline"
            >
              초기화
            </button>
          </div>
        )}
      </PopoverContent>
    </Popover>
  );
}
