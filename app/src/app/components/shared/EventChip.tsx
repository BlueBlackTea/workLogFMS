import { X } from "lucide-react";
import { cn } from "@/app/components/ui/utils";

interface EventChipProps {
  label: string;
  tooltip?: string;       // hover 시 표시할 텍스트 (추가자·추가일 등)
  onRemove?: () => void;  // 있으면 × 버튼 표시
  onClick?: () => void;   // 칩 자체 클릭 (필터 토글 등)
  active?: boolean;       // 필터 토글 활성 상태
  colour?: "default" | "amber" | "blue" | "green";
  className?: string;
}

const colourMap = {
  default: "bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200",
  amber:   "bg-amber-100 text-amber-800 border-amber-200 hover:bg-amber-200",
  blue:    "bg-blue-100 text-blue-800 border-blue-200 hover:bg-blue-200",
  green:   "bg-green-100 text-green-800 border-green-200 hover:bg-green-200",
};

const activeColourMap = {
  default: "bg-slate-700 text-white border-slate-700",
  amber:   "bg-amber-500 text-white border-amber-500",
  blue:    "bg-blue-600 text-white border-blue-600",
  green:   "bg-green-600 text-white border-green-600",
};

export function EventChip({
  label,
  tooltip,
  onRemove,
  onClick,
  active = false,
  colour = "default",
  className,
}: EventChipProps) {
  return (
    <span
      title={tooltip}
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border transition-colors cursor-default",
        active ? activeColourMap[colour] : colourMap[colour],
        className
      )}
    >
      {label}
      {onRemove && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          className="ml-0.5 rounded-full hover:bg-black/10 p-0.5 transition-colors"
          aria-label={`${label} 제거`}
        >
          <X className="w-2.5 h-2.5" />
        </button>
      )}
    </span>
  );
}
