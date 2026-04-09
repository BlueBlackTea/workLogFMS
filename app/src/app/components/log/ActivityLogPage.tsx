import { useState, useMemo } from "react";
import type { ActivityType } from "@/app/types";
import { useAppContext } from "@/app/context/AppContext";
import { LogFilterPanel } from "./LogFilterPanel";
import { ActivityCard } from "./ActivityCard";
import { ActivityFAB } from "./ActivityFAB";
import { ActivityDrawer } from "./ActivityDrawer";
import { FloatingPageToggle } from "@/app/components/FloatingPageToggle";

export function ActivityLogPage() {
  const { activities } = useAppContext();

  // 필터 상태
  const [filterEvent, setFilterEvent] = useState("");
  const [filterTypes, setFilterTypes] = useState<ActivityType[]>([]);
  const [filterTeam, setFilterTeam] = useState("");
  const [filterFrom, setFilterFrom] = useState("");
  const [filterTo, setFilterTo] = useState("");

  const [drawerOpen, setDrawerOpen] = useState(false);

  function toggleFilterType(t: ActivityType) {
    setFilterTypes((prev) =>
      prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]
    );
  }

  function resetFilters() {
    setFilterEvent("");
    setFilterTypes([]);
    setFilterTeam("");
    setFilterFrom("");
    setFilterTo("");
  }

  const filtered = useMemo(() => {
    return activities.filter((act) => {
      if (filterEvent && act.event !== filterEvent) return false;
      if (filterTypes.length > 0 && !filterTypes.includes(act.type)) return false;
      if (filterTeam && act.team !== filterTeam) return false;
      if (filterFrom && act.date < filterFrom) return false;
      if (filterTo && act.date > filterTo) return false;
      return true;
    });
  }, [activities, filterEvent, filterTypes, filterTeam, filterFrom, filterTo]);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* 헤더 */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-3">
          <h1 className="text-base font-semibold text-slate-800">마케팅 활동 로그</h1>
          <span className="text-xs text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">
            {filtered.length} / {activities.length}건
          </span>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-5 flex gap-5">
        {/* 좌측 필터 */}
        <LogFilterPanel
          filterEvent={filterEvent}
          setFilterEvent={setFilterEvent}
          filterTypes={filterTypes}
          toggleFilterType={toggleFilterType}
          filterTeam={filterTeam}
          setFilterTeam={setFilterTeam}
          filterFrom={filterFrom}
          setFilterFrom={setFilterFrom}
          filterTo={filterTo}
          setFilterTo={setFilterTo}
          onReset={resetFilters}
        />

        {/* 메인 카드 목록 */}
        <main className="flex-1 min-w-0">
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 text-slate-400">
              <p className="text-sm">활동 기록이 없습니다.</p>
              <p className="text-xs mt-1">우측 하단 버튼으로 새 활동을 기록하세요.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {filtered.map((act) => (
                <ActivityCard key={act.id} activity={act} />
              ))}
            </div>
          )}
        </main>
      </div>

      <ActivityFAB onClick={() => setDrawerOpen(true)} />
      <ActivityDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
      <FloatingPageToggle currentPage="log" />
    </div>
  );
}
