import type { CampaignRow as CampaignRowType } from "@/app/types";
import { CampaignRow } from "./CampaignRow";

interface CampaignTableProps {
  rows: CampaignRowType[];
  onUpdate: (id: string, patch: Partial<CampaignRowType>) => void;
}

export function CampaignTable({ rows, onUpdate }: CampaignTableProps) {
  return (
    <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-slate-50 border-b border-slate-200">
            <th className="w-10 text-center text-xs font-semibold text-slate-500 py-2.5 px-3">#</th>
            <th className="text-left text-xs font-semibold text-slate-500 py-2.5 px-3 min-w-[160px]">상대처</th>
            <th className="text-left text-xs font-semibold text-slate-500 py-2.5 px-3">행사</th>
            <th className="text-left text-xs font-semibold text-slate-500 py-2.5 px-3 min-w-[160px]">비고</th>
            <th className="w-16" />
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={5} className="text-center text-sm text-slate-400 py-12">
                행이 없습니다. 아래 버튼으로 추가하거나 붙여넣기하세요.
              </td>
            </tr>
          ) : (
            rows.map((row, idx) => (
              <CampaignRow
                key={row.id}
                row={row}
                index={idx}
                onUpdate={onUpdate}
              />
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
