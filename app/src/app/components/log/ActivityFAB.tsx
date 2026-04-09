import { Plus } from "lucide-react";

interface ActivityFABProps {
  onClick: () => void;
}

export function ActivityFAB({ onClick }: ActivityFABProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="fixed bottom-6 right-6 z-40 flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white text-sm font-medium px-5 py-3 rounded-full shadow-xl transition-all hover:scale-105 active:scale-95"
    >
      <Plus className="w-4 h-4" />
      활동 기록
    </button>
  );
}
