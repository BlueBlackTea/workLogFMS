import { useState, useRef } from "react";
import { UserPlus } from "lucide-react";
import { CounterpartRow } from "./CounterpartRow";
import { EventChip } from "@/app/components/shared/EventChip";
import { useAppContext } from "@/app/context/AppContext";
import type { Campaign } from "@/app/types";

interface CampaignDetailProps {
  campaign: Campaign;
}

export function CampaignDetail({ campaign }: CampaignDetailProps) {
  const {
    eventSeries,
    counterparts,
    contactLogs,
    addCounterpart,
    addCounterpartsBulk,
  } = useAppContext();

  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [addInput, setAddInput] = useState("");
  const addInputRef = useRef<HTMLInputElement>(null);

  const campaignSeries = eventSeries.filter((s) => campaign.seriesIds.includes(s.id));

  // 이 캠페인의 상대처들
  const myCps = counterparts.filter((cp) => cp.campaignId === campaign.id);

  // 필터 적용 (기간)
  const filteredCps = myCps.filter((cp) => {
    if (!dateFrom && !dateTo) return true;
    const logs = contactLogs.filter((l) => l.counterpartId === cp.id && !l.isCancelled);
    return logs.some((l) => {
      if (dateFrom && l.date < dateFrom) return false;
      if (dateTo && l.date > dateTo) return false;
      return true;
    });
  });

  // 상대처 추가 (Enter 또는 blur)
  function handleAddInput(value: string) {
    const lines = value.split("\n").map((s) => s.trim()).filter(Boolean);
    if (lines.length === 1) {
      addCounterpart(campaign.id, lines[0]);
    } else if (lines.length > 1) {
      addCounterpartsBulk(campaign.id, lines);
    }
    setAddInput("");
  }

  // 붙여넣기 대량 추가
  function handlePaste(e: React.ClipboardEvent<HTMLInputElement>) {
    const text = e.clipboardData.getData("text");
    const lines = text.split("\n").map((s) => s.trim()).filter(Boolean);
    if (lines.length > 1) {
      e.preventDefault();
      addCounterpartsBulk(campaign.id, lines);
      setAddInput("");
    }
  }

  return (
    <div className="flex flex-col h-full">
      {/* 헤더 */}
      <div className="px-6 py-4 border-b border-slate-200 bg-white">
        <h2 className="text-lg font-semibold text-slate-800">{campaign.name}</h2>
        <div className="flex items-center gap-2 mt-1 flex-wrap">
          {campaignSeries.map((s) => (
            <EventChip key={s.id} label={s.name} colour="blue" />
          ))}
          <span className="text-xs text-slate-400 ml-1">
            생성: {campaign.createdBy} · {new Date(campaign.createdAt).toLocaleDateString("ko-KR")}
          </span>
        </div>
        {campaign.description && (
          <p className="text-sm text-slate-500 mt-1">{campaign.description}</p>
        )}
      </div>

      {/* 필터 바 */}
      <div className="px-6 py-3 border-b border-slate-100 bg-slate-50 flex items-center gap-3 flex-wrap">
        <span className="text-xs text-slate-500 font-medium">기간 필터</span>
        <input
          type="date"
          value={dateFrom}
          onChange={(e) => setDateFrom(e.target.value)}
          className="text-xs border border-slate-200 rounded px-2 py-1 bg-white focus:outline-none focus:ring-1 focus:ring-slate-300"
        />
        <span className="text-xs text-slate-400">~</span>
        <input
          type="date"
          value={dateTo}
          onChange={(e) => setDateTo(e.target.value)}
          className="text-xs border border-slate-200 rounded px-2 py-1 bg-white focus:outline-none focus:ring-1 focus:ring-slate-300"
        />
        {(dateFrom || dateTo) && (
          <button
            type="button"
            onClick={() => { setDateFrom(""); setDateTo(""); }}
            className="text-xs text-slate-400 hover:text-slate-600 underline"
          >
            초기화
          </button>
        )}
        <span className="ml-auto text-xs text-slate-400">{filteredCps.length}개 상대처</span>
      </div>

      {/* 상대처 테이블 */}
      <div className="flex-1 overflow-auto">
        <table className="w-full text-sm min-w-[640px]">
          <thead className="sticky top-0 bg-white border-b border-slate-200 z-10">
            <tr>
              <th className="w-10 px-3 py-2 text-center text-xs font-medium text-slate-500">#</th>
              <th className="px-3 py-2 text-left text-xs font-medium text-slate-500">상대처</th>
              <th className="w-16 px-3 py-2 text-center text-xs font-medium text-slate-500">컨택</th>
              <th className="px-3 py-2 text-left text-xs font-medium text-slate-500">연결된 행사</th>
              <th className="w-24 px-3 py-2 text-left text-xs font-medium text-slate-500">최근 컨택</th>
              <th className="px-3 py-2 text-left text-xs font-medium text-slate-500">비고</th>
              <th className="w-8" />
            </tr>
          </thead>
          <tbody>
            {filteredCps.map((cp, i) => (
              <CounterpartRow
                key={cp.id}
                index={i}
                campaign={campaign}
                counterpart={cp}
                logs={contactLogs.filter((l) => l.counterpartId === cp.id)}
              />
            ))}
          </tbody>
        </table>

        {filteredCps.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-slate-400">
            <UserPlus className="w-8 h-8 mb-2 opacity-30" />
            <p className="text-sm">상대처를 추가하세요.</p>
          </div>
        )}
      </div>

      {/* 상대처 추가 바 */}
      <div className="px-6 py-3 border-t border-slate-200 bg-white">
        <div className="flex items-center gap-2">
          <input
            ref={addInputRef}
            type="text"
            value={addInput}
            onChange={(e) => setAddInput(e.target.value)}
            onPaste={handlePaste}
            onKeyDown={(e) => {
              if (e.key === "Enter" && addInput.trim()) {
                handleAddInput(addInput);
              }
            }}
            placeholder="상대처명 입력 후 Enter / 여러 줄 붙여넣기로 일괄 추가"
            className="flex-1 text-sm border border-slate-200 rounded-md px-3 py-1.5 focus:outline-none focus:ring-1 focus:ring-slate-300"
          />
          <button
            type="button"
            onClick={() => addInput.trim() && handleAddInput(addInput)}
            className="px-3 py-1.5 rounded-md bg-slate-800 text-white text-sm hover:bg-slate-700 transition-colors"
          >
            추가
          </button>
        </div>
      </div>
    </div>
  );
}
