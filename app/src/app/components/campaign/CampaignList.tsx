import { useState } from "react";
import { Plus, Search } from "lucide-react";
import { EventChip } from "@/app/components/shared/EventChip";
import { useAppContext } from "@/app/context/AppContext";
import type { Campaign } from "@/app/types";

interface CampaignListProps {
  selectedId: string | null;
  onSelect: (campaign: Campaign) => void;
}

export function CampaignList({ selectedId, onSelect }: CampaignListProps) {
  const {
    eventSeries,
    campaigns,
    counterparts,
    contactLogs,
    addCampaign,
  } = useAppContext();

  const [search, setSearch] = useState("");
  const [filterSeriesIds, setFilterSeriesIds] = useState<string[]>([]);
  const [creating, setCreating] = useState(false);
  const [newName, setNewName] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [newSeriesIds, setNewSeriesIds] = useState<string[]>([]);

  // 필터링
  const filtered = campaigns.filter((c) => {
    const matchName = c.name.toLowerCase().includes(search.toLowerCase());
    const matchSeries =
      filterSeriesIds.length === 0 ||
      c.seriesIds.some((sid) => filterSeriesIds.includes(sid));
    return matchName && matchSeries;
  });

  function handleCreate() {
    if (!newName.trim()) return;
    const campaign = addCampaign(newName.trim(), newSeriesIds, newDesc.trim() || undefined);
    setNewName("");
    setNewDesc("");
    setNewSeriesIds([]);
    setCreating(false);
    onSelect(campaign);
  }

  // 캠페인별 통계
  function stats(camp: Campaign) {
    const myCps = counterparts.filter((cp) => cp.campaignId === camp.id && !cp.isCancelled);
    const myLogs = contactLogs.filter((l) => l.campaignId === camp.id && !l.isCancelled);
    const latest = myLogs.reduce<string | null>((a, l) => (l.date > (a ?? "") ? l.date : a), null);
    return { cpCount: myCps.length, logCount: myLogs.length, latest };
  }

  return (
    <div className="flex flex-col h-full border-r border-slate-200 bg-white">
      {/* 검색 */}
      <div className="px-3 py-3 border-b border-slate-100">
        <div className="relative">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="캠페인 검색..."
            className="w-full pl-8 pr-3 py-1.5 text-sm border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-slate-300"
          />
        </div>
      </div>

      {/* 행사구분 필터 */}
      <div className="px-3 py-2 border-b border-slate-100">
        <p className="text-xs text-slate-500 mb-1.5">행사구분 필터</p>
        <div className="flex flex-wrap gap-1">
          {eventSeries.map((s) => (
            <EventChip
              key={s.id}
              label={s.name}
              colour="blue"
              active={filterSeriesIds.includes(s.id)}
              onClick={() =>
                setFilterSeriesIds((prev) =>
                  prev.includes(s.id) ? prev.filter((id) => id !== s.id) : [...prev, s.id]
                )
              }
              className="cursor-pointer"
            />
          ))}
        </div>
      </div>

      {/* 캠페인 목록 */}
      <div className="flex-1 overflow-y-auto">
        {filtered.map((c) => {
          const { cpCount, logCount, latest } = stats(c);
          const isSelected = c.id === selectedId;
          const series = eventSeries.filter((s) => c.seriesIds.includes(s.id));
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => onSelect(c)}
              className={`w-full text-left px-3 py-3 border-b border-slate-100 transition-colors ${
                isSelected ? "bg-slate-100" : "hover:bg-slate-50"
              }`}
            >
              <p className={`text-sm font-medium truncate ${isSelected ? "text-slate-900" : "text-slate-700"}`}>
                {c.name}
              </p>
              <div className="flex flex-wrap gap-1 mt-1">
                {series.map((s) => (
                  <EventChip key={s.id} label={s.name} colour="blue" className="text-[10px] px-1.5 py-0" />
                ))}
              </div>
              <div className="flex items-center gap-2 mt-1.5 text-xs text-slate-400">
                <span>상대처 {cpCount}개</span>
                <span>·</span>
                <span>컨택 {logCount}회</span>
                {latest && (
                  <>
                    <span>·</span>
                    <span>최근 {new Date(latest).toLocaleDateString("ko-KR", { month: "short", day: "numeric" })}</span>
                  </>
                )}
              </div>
            </button>
          );
        })}
        {filtered.length === 0 && (
          <p className="text-center text-xs text-slate-400 py-8">캠페인이 없습니다.</p>
        )}
      </div>

      {/* 캠페인 생성 폼 */}
      {creating && (
        <div className="px-3 py-3 border-t border-slate-200 bg-slate-50 space-y-2">
          <input
            autoFocus
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="캠페인명 *"
            className="w-full text-sm border border-slate-200 rounded-md px-2.5 py-1.5 focus:outline-none focus:ring-1 focus:ring-slate-300"
          />
          <input
            type="text"
            value={newDesc}
            onChange={(e) => setNewDesc(e.target.value)}
            placeholder="설명 (선택)"
            className="w-full text-sm border border-slate-200 rounded-md px-2.5 py-1.5 focus:outline-none focus:ring-1 focus:ring-slate-300"
          />
          <div>
            <p className="text-xs text-slate-500 mb-1">행사구분 (다중 선택)</p>
            <div className="flex flex-wrap gap-1">
              {eventSeries.map((s) => (
                <EventChip
                  key={s.id}
                  label={s.name}
                  colour="blue"
                  active={newSeriesIds.includes(s.id)}
                  onClick={() =>
                    setNewSeriesIds((prev) =>
                      prev.includes(s.id) ? prev.filter((id) => id !== s.id) : [...prev, s.id]
                    )
                  }
                  className="cursor-pointer"
                />
              ))}
            </div>
            <p className="text-[10px] text-slate-400 mt-1">
              선택한 행사구분의 행사를 컨택 기록에 연결할 수 있습니다.
            </p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => { setCreating(false); setNewName(""); setNewDesc(""); setNewSeriesIds([]); }}
              className="flex-1 text-sm border border-slate-200 rounded-md py-1.5 hover:bg-slate-100 transition-colors"
            >
              취소
            </button>
            <button
              type="button"
              onClick={handleCreate}
              disabled={!newName.trim()}
              className="flex-1 text-sm bg-slate-800 text-white rounded-md py-1.5 hover:bg-slate-700 transition-colors disabled:opacity-50"
            >
              생성
            </button>
          </div>
        </div>
      )}

      {/* + 캠페인 생성 버튼 */}
      {!creating && (
        <div className="px-3 py-3 border-t border-slate-200">
          <button
            type="button"
            onClick={() => setCreating(true)}
            className="w-full flex items-center justify-center gap-1.5 text-sm text-slate-600 border border-dashed border-slate-300 rounded-md py-2 hover:bg-slate-50 hover:border-slate-400 transition-colors"
          >
            <Plus className="w-4 h-4" />
            캠페인 생성
          </button>
        </div>
      )}
    </div>
  );
}
