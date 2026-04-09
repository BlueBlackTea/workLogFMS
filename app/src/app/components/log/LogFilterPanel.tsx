import type { ActivityType, Team } from "@/app/types";
import { useAppContext } from "@/app/context/AppContext";
import { EventChip } from "@/app/components/shared/EventChip";

const ACTIVITY_TYPES: ActivityType[] = ["SNS·콘텐츠", "광고", "PR·언론·인플루언서"];
const TEAMS: Team[] = ["영업팀", "마케팅팀", "기획팀", "운영팀", "기타"];

interface LogFilterPanelProps {
  filterEvent: string;
  setFilterEvent: (v: string) => void;
  filterTypes: ActivityType[];
  toggleFilterType: (t: ActivityType) => void;
  filterTeam: string;
  setFilterTeam: (v: string) => void;
  filterFrom: string;
  setFilterFrom: (v: string) => void;
  filterTo: string;
  setFilterTo: (v: string) => void;
  onReset: () => void;
}

const typeColour = {
  "SNS·콘텐츠": "bg-pink-100 text-pink-700 border-pink-200 hover:bg-pink-200",
  "광고": "bg-orange-100 text-orange-700 border-orange-200 hover:bg-orange-200",
  "PR·언론·인플루언서": "bg-blue-100 text-blue-700 border-blue-200 hover:bg-blue-200",
};
const typeActiveColour = {
  "SNS·콘텐츠": "bg-pink-500 text-white border-pink-500",
  "광고": "bg-orange-500 text-white border-orange-500",
  "PR·언론·인플루언서": "bg-blue-500 text-white border-blue-500",
};

export function LogFilterPanel({
  filterEvent, setFilterEvent,
  filterTypes, toggleFilterType,
  filterTeam, setFilterTeam,
  filterFrom, setFilterFrom,
  filterTo, setFilterTo,
  onReset,
}: LogFilterPanelProps) {
  const { events } = useAppContext();

  const hasFilter = filterEvent || filterTypes.length > 0 || filterTeam || filterFrom || filterTo;

  return (
    <aside className="w-64 flex-shrink-0 space-y-5">
      <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-4 sticky top-[57px]">
        <div className="flex items-center justify-between">
          <p className="text-xs font-semibold text-slate-700 uppercase tracking-wider">필터</p>
          {hasFilter && (
            <button
              type="button"
              onClick={onReset}
              className="text-xs text-slate-400 hover:text-slate-600 underline"
            >
              초기화
            </button>
          )}
        </div>

        {/* 행사 */}
        <div>
          <label className="block text-xs font-medium text-slate-500 mb-1.5">행사</label>
          <select
            value={filterEvent}
            onChange={(e) => setFilterEvent(e.target.value)}
            className="w-full text-sm px-2.5 py-1.5 border border-slate-200 rounded-lg outline-none focus:border-slate-400 bg-white"
          >
            <option value="">전체 행사</option>
            {events.map((ev) => (
              <option key={ev.id} value={ev.name}>{ev.name}</option>
            ))}
          </select>
        </div>

        {/* 활동 유형 */}
        <div>
          <label className="block text-xs font-medium text-slate-500 mb-1.5">활동 유형</label>
          <div className="flex flex-col gap-1.5">
            {ACTIVITY_TYPES.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => toggleFilterType(t)}
                className={`text-xs px-2.5 py-1.5 rounded-lg border text-left transition-colors ${
                  filterTypes.includes(t) ? typeActiveColour[t] : typeColour[t]
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* 팀 */}
        <div>
          <label className="block text-xs font-medium text-slate-500 mb-1.5">소속팀</label>
          <select
            value={filterTeam}
            onChange={(e) => setFilterTeam(e.target.value)}
            className="w-full text-sm px-2.5 py-1.5 border border-slate-200 rounded-lg outline-none focus:border-slate-400 bg-white"
          >
            <option value="">전체 팀</option>
            {TEAMS.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>

        {/* 날짜 범위 */}
        <div>
          <label className="block text-xs font-medium text-slate-500 mb-1.5">날짜 범위</label>
          <div className="space-y-1.5">
            <input
              type="date"
              value={filterFrom}
              onChange={(e) => setFilterFrom(e.target.value)}
              className="w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded-lg outline-none focus:border-slate-400"
              placeholder="시작일"
            />
            <input
              type="date"
              value={filterTo}
              onChange={(e) => setFilterTo(e.target.value)}
              className="w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded-lg outline-none focus:border-slate-400"
              placeholder="종료일"
            />
          </div>
        </div>
      </div>
    </aside>
  );
}
