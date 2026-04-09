import { useState } from "react";
import { Paperclip, ChevronDown, ChevronUp, TrendingUp, Image } from "lucide-react";
import type { MarketingActivity } from "@/app/types";
import { useAppContext } from "@/app/context/AppContext";

interface ActivityCardProps {
  activity: MarketingActivity;
}

const typeConfig = {
  "SNS·콘텐츠": {
    badge: "bg-pink-100 text-pink-700 border-pink-200",
    dot: "bg-pink-400",
  },
  "광고": {
    badge: "bg-orange-100 text-orange-700 border-orange-200",
    dot: "bg-orange-400",
  },
  "PR·언론·인플루언서": {
    badge: "bg-blue-100 text-blue-700 border-blue-200",
    dot: "bg-blue-400",
  },
};

function formatDate(dateStr: string) {
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return dateStr;
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, "0")}.${String(d.getDate()).padStart(2, "0")}`;
}

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes}B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)}KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)}MB`;
}

export function ActivityCard({ activity }: ActivityCardProps) {
  const { trackingCodes } = useAppContext();
  const [expanded, setExpanded] = useState(false);

  const cfg = typeConfig[activity.type];
  const trackingCode = activity.trackingCodeId
    ? trackingCodes.find((tc) => tc.id === activity.trackingCodeId)
    : undefined;

  const hasPerformance =
    (activity.type === "SNS·콘텐츠" || activity.type === "광고") &&
    activity.conversionRate != null;

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
      {/* 헤더 */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center flex-wrap gap-2">
          <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${cfg.badge}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
            {activity.type}
          </span>
          {activity.event && (
            <span className="text-xs px-2 py-0.5 bg-amber-50 text-amber-700 border border-amber-200 rounded-full font-medium">
              {activity.event}
            </span>
          )}
        </div>
        <div className="text-right flex-shrink-0">
          <p className="text-xs text-slate-400">{formatDate(activity.date)}</p>
          <p className="text-xs text-slate-500 mt-0.5">
            {activity.team} · {activity.author}
          </p>
        </div>
      </div>

      {/* 유형별 메타데이터 */}
      <div className="mb-2.5">
        {activity.type === "SNS·콘텐츠" && (
          <div className="flex flex-wrap gap-1.5 items-center">
            {activity.snsPlatforms?.map((p) => (
              <span key={p} className="text-xs px-1.5 py-0.5 bg-pink-50 text-pink-600 border border-pink-100 rounded">
                {p}
              </span>
            ))}
            {activity.snsFormat && (
              <span className="text-xs px-1.5 py-0.5 bg-purple-50 text-purple-600 border border-purple-100 rounded">
                {activity.snsFormat}
              </span>
            )}
          </div>
        )}
        {activity.type === "광고" && activity.adChannel && (
          <span className="text-xs px-1.5 py-0.5 bg-orange-50 text-orange-600 border border-orange-100 rounded">
            {activity.adChannel}
          </span>
        )}
        {activity.type === "PR·언론·인플루언서" && (
          <div className="flex flex-wrap gap-1.5 items-center">
            {activity.prType && (
              <span className="text-xs px-1.5 py-0.5 bg-blue-50 text-blue-600 border border-blue-100 rounded">
                {activity.prType}
              </span>
            )}
            {activity.prTarget && (
              <span className="text-xs text-slate-500">{activity.prTarget}</span>
            )}
          </div>
        )}
      </div>

      {/* 활동 내용 */}
      <p className={`text-sm text-slate-700 leading-relaxed mb-3 ${!expanded ? "line-clamp-3" : ""}`}>
        {activity.content}
      </p>
      {activity.content.length > 100 && (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="flex items-center gap-1 text-xs text-slate-400 hover:text-slate-600 mb-3 transition-colors"
        >
          {expanded ? <><ChevronUp className="w-3.5 h-3.5" />접기</> : <><ChevronDown className="w-3.5 h-3.5" />더보기</>}
        </button>
      )}

      {/* 성과 박스 (SNS·광고 필수) */}
      {hasPerformance && (
        <div className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-2.5 mb-2.5 space-y-1.5">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-3.5 h-3.5 text-emerald-500" />
            <span className="text-xs font-semibold text-slate-600">성과</span>
          </div>
          <div className="flex flex-wrap gap-3 items-center">
            <div className="flex items-baseline gap-1">
              <span className="text-lg font-bold text-emerald-600">{activity.conversionRate}%</span>
              <span className="text-xs text-slate-500">전환율</span>
            </div>
            {trackingCode && (
              <span
                title={[
                  trackingCode.source && `source: ${trackingCode.source}`,
                  trackingCode.medium && `medium: ${trackingCode.medium}`,
                  trackingCode.campaign && `campaign: ${trackingCode.campaign}`,
                ].filter(Boolean).join("\n")}
                className="inline-flex items-center gap-1 text-xs px-2 py-0.5 bg-indigo-50 text-indigo-700 border border-indigo-100 rounded-full cursor-help"
              >
                🔗 {trackingCode.label}
              </span>
            )}
          </div>
          {activity.result && (
            <p className="text-xs text-slate-600 mt-1">{activity.result}</p>
          )}
        </div>
      )}

      {/* PR 결과 텍스트 (성과 박스 없음) */}
      {activity.type === "PR·언론·인플루언서" && activity.result && (
        <div className="bg-blue-50 border border-blue-100 rounded-lg px-3 py-2 mb-2.5">
          <p className="text-xs text-blue-700">{activity.result}</p>
        </div>
      )}

      {/* 첨부파일 */}
      {activity.attachments && activity.attachments.length > 0 && (
        <div className="border-t border-slate-100 pt-2.5 mt-2.5">
          <div className="flex items-center gap-1 mb-1.5 text-xs text-slate-400 font-medium">
            <Paperclip className="w-3 h-3" />
            첨부파일 {activity.attachments.length}개
          </div>
          <div className="flex flex-wrap gap-2">
            {activity.attachments.map((att) => (
              <div key={att.id} className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 rounded-lg px-2 py-1.5">
                {att.type.startsWith("image/") ? (
                  <img
                    src={att.dataUrl}
                    alt={att.name}
                    className="w-8 h-8 object-cover rounded"
                  />
                ) : (
                  <div className="w-8 h-8 bg-slate-100 rounded flex items-center justify-center">
                    <Image className="w-4 h-4 text-slate-400" />
                  </div>
                )}
                <div>
                  <p className="text-xs font-medium text-slate-700 max-w-[120px] truncate">{att.name}</p>
                  <p className="text-xs text-slate-400">{formatBytes(att.size)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
