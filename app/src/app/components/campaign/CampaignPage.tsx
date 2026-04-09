import { useState } from "react";
import { CampaignList } from "./CampaignList";
import { CampaignDetail } from "./CampaignDetail";
import { FloatingPageToggle } from "@/app/components/FloatingPageToggle";
import { useAppContext } from "@/app/context/AppContext";
import type { Campaign } from "@/app/types";

export function CampaignPage() {
  const { campaigns } = useAppContext();
  const [selectedCampaign, setSelectedCampaign] = useState<Campaign | null>(
    campaigns.length > 0 ? campaigns[0] : null
  );

  // 선택된 캠페인이 목록에 여전히 있는지 확인
  const activeCampaign = selectedCampaign
    ? campaigns.find((c) => c.id === selectedCampaign.id) ?? null
    : null;

  return (
    <div className="flex h-screen bg-white overflow-hidden">
      {/* 좌측 패널 — 캠페인 목록 */}
      <div className="w-64 shrink-0 flex flex-col overflow-hidden border-r border-slate-200">
        <div className="px-4 py-3 border-b border-slate-200">
          <h1 className="text-base font-semibold text-slate-800">캠페인 관리</h1>
        </div>
        <div className="flex-1 overflow-hidden">
          <CampaignList
            selectedId={activeCampaign?.id ?? null}
            onSelect={(c) => setSelectedCampaign(c)}
          />
        </div>
      </div>

      {/* 우측 패널 — 캠페인 상세 */}
      <div className="flex-1 overflow-hidden">
        {activeCampaign ? (
          <CampaignDetail campaign={activeCampaign} />
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-slate-400">
            <p className="text-sm">캠페인을 선택하거나 새로 생성하세요.</p>
          </div>
        )}
      </div>

      <FloatingPageToggle currentPage="campaign" />
    </div>
  );
}
