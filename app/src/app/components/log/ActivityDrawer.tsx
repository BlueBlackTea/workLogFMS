import { useState, useRef, type ChangeEvent } from "react";
import { X, Upload, Trash2, ChevronLeft } from "lucide-react";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerClose,
} from "@/app/components/ui/drawer";
import { useAppContext } from "@/app/context/AppContext";
import type {
  ActivityType,
  Team,
  SNSPlatform,
  SNSFormat,
  AdChannel,
  PRType,
  MarketingActivity,
  Attachment,
} from "@/app/types";

interface ActivityDrawerProps {
  open: boolean;
  onClose: () => void;
}

const SNS_PLATFORMS: SNSPlatform[] = ["인스타그램", "페이스북", "유튜브", "기타"];
const SNS_FORMATS: SNSFormat[] = ["피드", "릴스·숏폼", "스토리", "영상"];
const AD_CHANNELS: AdChannel[] = ["온라인", "오프라인", "디지털광고(배너/검색)", "기타"];
const PR_TYPES: PRType[] = ["보도자료", "협찬", "파트너십·공동프로모션"];
const TEAMS: Team[] = ["영업팀", "마케팅팀", "기획팀", "운영팀", "기타"];

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes}B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)}KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)}MB`;
}

export function ActivityDrawer({ open, onClose }: ActivityDrawerProps) {
  const { events, trackingCodes, setActivities, currentUser } = useAppContext();

  // Step 1: 유형 선택 / Step 2: 폼
  const [step, setStep] = useState<1 | 2>(1);
  const [selectedType, setSelectedType] = useState<ActivityType | null>(null);

  // 공통 필드
  const [event, setEvent] = useState("");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [team, setTeam] = useState<Team>("마케팅팀");
  const [author, setAuthor] = useState(currentUser.name);
  const [content, setContent] = useState("");
  const [result, setResult] = useState("");
  const [attachments, setAttachments] = useState<Attachment[]>([]);

  // SNS
  const [snsPlatforms, setSnsPlatforms] = useState<SNSPlatform[]>([]);
  const [snsFormat, setSnsFormat] = useState<SNSFormat>("피드");

  // 광고
  const [adChannel, setAdChannel] = useState<AdChannel>("디지털광고(배너/검색)");
  const [adNote, setAdNote] = useState("");

  // PR
  const [prTarget, setPrTarget] = useState("");
  const [prType, setPrType] = useState<PRType>("보도자료");

  // 성과
  const [conversionRateStr, setConversionRateStr] = useState("");
  const [trackingCodeId, setTrackingCodeId] = useState("");

  const fileInputRef = useRef<HTMLInputElement>(null);

  function resetForm() {
    setStep(1);
    setSelectedType(null);
    setEvent("");
    setDate(new Date().toISOString().slice(0, 10));
    setTeam("마케팅팀");
    setAuthor(currentUser.name);
    setContent("");
    setResult("");
    setAttachments([]);
    setSnsPlatforms([]);
    setSnsFormat("피드");
    setAdChannel("디지털광고(배너/검색)");
    setAdNote("");
    setPrTarget("");
    setPrType("보도자료");
    setConversionRateStr("");
    setTrackingCodeId("");
  }

  function handleClose() {
    resetForm();
    onClose();
  }

  function handleSelectType(t: ActivityType) {
    setSelectedType(t);
    setStep(2);
  }

  function toggleSnsPlatform(p: SNSPlatform) {
    setSnsPlatforms((prev) =>
      prev.includes(p) ? prev.filter((x) => x !== p) : [...prev, p]
    );
  }

  function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = (ev) => {
        const att: Attachment = {
          id: `att_${Date.now()}_${Math.random().toString(36).slice(2)}`,
          name: file.name,
          size: file.size,
          type: file.type,
          dataUrl: ev.target?.result as string,
        };
        setAttachments((prev) => [...prev, att]);
      };
      reader.readAsDataURL(file);
    });
    // reset so same file can be re-uploaded
    e.target.value = "";
  }

  // SNS·광고는 전환율 필수
  const needsConversion = selectedType === "SNS·콘텐츠" || selectedType === "광고";
  const conversionRate = parseFloat(conversionRateStr);
  const conversionValid = !needsConversion || (!isNaN(conversionRate) && conversionRateStr.trim() !== "");

  const canSave = selectedType && content.trim() && conversionValid;

  function handleSave() {
    if (!canSave || !selectedType) return;

    const newActivity: MarketingActivity = {
      id: `act_${Date.now()}`,
      type: selectedType,
      event,
      date,
      team,
      author,
      content,
      ...(selectedType === "SNS·콘텐츠" && {
        snsPlatforms,
        snsFormat,
        conversionRate,
        trackingCodeId: trackingCodeId || undefined,
      }),
      ...(selectedType === "광고" && {
        adChannel,
        adNote: adNote || undefined,
        conversionRate,
        trackingCodeId: trackingCodeId || undefined,
      }),
      ...(selectedType === "PR·언론·인플루언서" && {
        prTarget: prTarget || undefined,
        prType,
      }),
      result: result || undefined,
      attachments,
    };

    setActivities((prev) => [newActivity, ...prev]);
    handleClose();
  }

  const selectedTrackingCode = trackingCodes.find((tc) => tc.id === trackingCodeId);

  return (
    <Drawer open={open} onOpenChange={(v) => !v && handleClose()}>
      <DrawerContent className="max-h-[90vh] flex flex-col">
        <DrawerHeader className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            {step === 2 && (
              <button
                type="button"
                onClick={() => setStep(1)}
                className="p-1 rounded hover:bg-slate-100 transition-colors"
              >
                <ChevronLeft className="w-4 h-4 text-slate-500" />
              </button>
            )}
            <DrawerTitle className="text-base font-semibold text-slate-800">
              {step === 1 ? "활동 유형 선택" : `${selectedType} 기록`}
            </DrawerTitle>
          </div>
          <DrawerClose asChild>
            <button
              type="button"
              onClick={handleClose}
              className="p-1 rounded hover:bg-slate-100 transition-colors"
            >
              <X className="w-4 h-4 text-slate-500" />
            </button>
          </DrawerClose>
        </DrawerHeader>

        <div className="overflow-y-auto flex-1 px-4 py-4">
          {/* Step 1: 유형 선택 */}
          {step === 1 && (
            <div className="grid gap-3">
              {(["SNS·콘텐츠", "광고", "PR·언론·인플루언서"] as ActivityType[]).map((t) => {
                const colourMap = {
                  "SNS·콘텐츠": "border-pink-200 hover:border-pink-400 hover:bg-pink-50",
                  "광고": "border-orange-200 hover:border-orange-400 hover:bg-orange-50",
                  "PR·언론·인플루언서": "border-blue-200 hover:border-blue-400 hover:bg-blue-50",
                };
                const iconMap = {
                  "SNS·콘텐츠": "📱",
                  "광고": "📢",
                  "PR·언론·인플루언서": "📰",
                };
                const descMap = {
                  "SNS·콘텐츠": "인스타그램, 페이스북 등 소셜미디어 콘텐츠 제작 및 업로드",
                  "광고": "온/오프라인 광고 소재 집행, 예산 및 채널 관리",
                  "PR·언론·인플루언서": "보도자료 배포, 협찬, 파트너십 기록",
                };
                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => handleSelectType(t)}
                    className={`flex items-start gap-3 p-4 border-2 rounded-xl text-left transition-all ${colourMap[t]}`}
                  >
                    <span className="text-2xl">{iconMap[t]}</span>
                    <div>
                      <p className="font-semibold text-slate-800 text-sm">{t}</p>
                      <p className="text-xs text-slate-500 mt-0.5">{descMap[t]}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {/* Step 2: 폼 */}
          {step === 2 && selectedType && (
            <div className="space-y-4">
              {/* 행사 */}
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">행사명</label>
                <select
                  value={event}
                  onChange={(e) => setEvent(e.target.value)}
                  className="w-full text-sm px-3 py-2 border border-slate-200 rounded-lg outline-none focus:border-slate-400 bg-white"
                >
                  <option value="">행사 선택 (선택)</option>
                  {events.map((ev) => (
                    <option key={ev.id} value={ev.name}>{ev.name}</option>
                  ))}
                </select>
              </div>

              {/* 날짜 / 팀 / 담당자 */}
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">날짜</label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full text-sm px-3 py-2 border border-slate-200 rounded-lg outline-none focus:border-slate-400"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">소속팀</label>
                  <select
                    value={team}
                    onChange={(e) => setTeam(e.target.value as Team)}
                    className="w-full text-sm px-3 py-2 border border-slate-200 rounded-lg outline-none focus:border-slate-400 bg-white"
                  >
                    {TEAMS.map((t) => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">담당자</label>
                  <input
                    type="text"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    className="w-full text-sm px-3 py-2 border border-slate-200 rounded-lg outline-none focus:border-slate-400"
                  />
                </div>
              </div>

              {/* SNS 전용 */}
              {selectedType === "SNS·콘텐츠" && (
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">플랫폼 (복수 선택)</label>
                    <div className="flex flex-wrap gap-2">
                      {SNS_PLATFORMS.map((p) => (
                        <button
                          key={p}
                          type="button"
                          onClick={() => toggleSnsPlatform(p)}
                          className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
                            snsPlatforms.includes(p)
                              ? "bg-pink-500 text-white border-pink-500"
                              : "bg-white text-slate-600 border-slate-200 hover:border-pink-300"
                          }`}
                        >
                          {p}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">콘텐츠 형태</label>
                    <div className="flex flex-wrap gap-2">
                      {SNS_FORMATS.map((f) => (
                        <button
                          key={f}
                          type="button"
                          onClick={() => setSnsFormat(f)}
                          className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
                            snsFormat === f
                              ? "bg-purple-500 text-white border-purple-500"
                              : "bg-white text-slate-600 border-slate-200 hover:border-purple-300"
                          }`}
                        >
                          {f}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* 광고 전용 */}
              {selectedType === "광고" && (
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">광고 채널</label>
                    <div className="flex flex-wrap gap-2">
                      {AD_CHANNELS.map((c) => (
                        <button
                          key={c}
                          type="button"
                          onClick={() => setAdChannel(c)}
                          className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
                            adChannel === c
                              ? "bg-orange-500 text-white border-orange-500"
                              : "bg-white text-slate-600 border-slate-200 hover:border-orange-300"
                          }`}
                        >
                          {c}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">광고 상세 (선택)</label>
                    <input
                      type="text"
                      value={adNote}
                      onChange={(e) => setAdNote(e.target.value)}
                      placeholder="매체명, 소재 크기, 집행 기간 등"
                      className="w-full text-sm px-3 py-2 border border-slate-200 rounded-lg outline-none focus:border-slate-400"
                    />
                  </div>
                </div>
              )}

              {/* PR 전용 */}
              {selectedType === "PR·언론·인플루언서" && (
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">상대처명 (언론사 / 인플루언서 / 파트너사)</label>
                    <input
                      type="text"
                      value={prTarget}
                      onChange={(e) => setPrTarget(e.target.value)}
                      placeholder="예: 중앙일보, @influencer_id, ㈜파트너사"
                      className="w-full text-sm px-3 py-2 border border-slate-200 rounded-lg outline-none focus:border-slate-400"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">유형</label>
                    <div className="flex flex-wrap gap-2">
                      {PR_TYPES.map((pt) => (
                        <button
                          key={pt}
                          type="button"
                          onClick={() => setPrType(pt)}
                          className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
                            prType === pt
                              ? "bg-blue-500 text-white border-blue-500"
                              : "bg-white text-slate-600 border-slate-200 hover:border-blue-300"
                          }`}
                        >
                          {pt}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* 활동 내용 */}
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">
                  활동 내용 <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="진행한 활동을 자유롭게 기록하세요"
                  rows={3}
                  className="w-full text-sm px-3 py-2 border border-slate-200 rounded-lg outline-none focus:border-slate-400 resize-none"
                />
              </div>

              {/* 전환율 + 유입코드 (SNS·광고 필수) */}
              {needsConversion && (
                <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-3 space-y-3">
                  <p className="text-xs font-semibold text-emerald-700">📊 성과 입력</p>
                  <div className="flex items-end gap-3">
                    <div className="flex-1">
                      <label className="block text-xs font-medium text-slate-600 mb-1">
                        전환율 (%) <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="number"
                        min="0"
                        max="100"
                        step="0.1"
                        value={conversionRateStr}
                        onChange={(e) => setConversionRateStr(e.target.value)}
                        placeholder="예: 3.2"
                        className={`w-full text-sm px-3 py-2 border rounded-lg outline-none focus:border-emerald-400 ${
                          needsConversion && conversionRateStr === "" ? "border-red-200 bg-red-50" : "border-slate-200"
                        }`}
                      />
                    </div>
                    <div className="flex-[2]">
                      <label className="block text-xs font-medium text-slate-600 mb-1">유입코드 (선택)</label>
                      <select
                        value={trackingCodeId}
                        onChange={(e) => setTrackingCodeId(e.target.value)}
                        className="w-full text-sm px-3 py-2 border border-slate-200 rounded-lg outline-none focus:border-emerald-400 bg-white"
                      >
                        <option value="">선택 안 함</option>
                        {trackingCodes.map((tc) => (
                          <option key={tc.id} value={tc.id}>{tc.label}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  {selectedTrackingCode && (
                    <div className="flex flex-wrap gap-1.5 text-xs">
                      {selectedTrackingCode.source && (
                        <span className="px-1.5 py-0.5 bg-white border border-emerald-200 rounded text-slate-600">
                          source: {selectedTrackingCode.source}
                        </span>
                      )}
                      {selectedTrackingCode.medium && (
                        <span className="px-1.5 py-0.5 bg-white border border-emerald-200 rounded text-slate-600">
                          medium: {selectedTrackingCode.medium}
                        </span>
                      )}
                      {selectedTrackingCode.campaign && (
                        <span className="px-1.5 py-0.5 bg-white border border-emerald-200 rounded text-slate-600">
                          campaign: {selectedTrackingCode.campaign}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* 결과/성과 텍스트 */}
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">결과 / 성과 (선택)</label>
                <input
                  type="text"
                  value={result}
                  onChange={(e) => setResult(e.target.value)}
                  placeholder="도달 수, 기사 게재 수, 파트너 참여 등 수치 포함 기록"
                  className="w-full text-sm px-3 py-2 border border-slate-200 rounded-lg outline-none focus:border-slate-400"
                />
              </div>

              {/* 파일 첨부 */}
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">파일 첨부 (선택)</label>
                <div
                  className="border-2 border-dashed border-slate-200 rounded-lg p-4 text-center cursor-pointer hover:border-slate-400 transition-colors"
                  onClick={() => fileInputRef.current?.click()}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    const files = Array.from(e.dataTransfer.files);
                    const fakeEvt = { target: { files, value: "" } } as unknown as ChangeEvent<HTMLInputElement>;
                    // manual processing
                    files.forEach((file) => {
                      const reader = new FileReader();
                      reader.onload = (ev) => {
                        const att: Attachment = {
                          id: `att_${Date.now()}_${Math.random().toString(36).slice(2)}`,
                          name: file.name,
                          size: file.size,
                          type: file.type,
                          dataUrl: ev.target?.result as string,
                        };
                        setAttachments((prev) => [...prev, att]);
                      };
                      reader.readAsDataURL(file);
                    });
                  }}
                >
                  <Upload className="w-5 h-5 text-slate-300 mx-auto mb-1" />
                  <p className="text-xs text-slate-400">클릭하거나 파일을 여기로 드래그하세요</p>
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  className="hidden"
                  onChange={handleFileChange}
                />
                {attachments.length > 0 && (
                  <div className="mt-2 space-y-1.5">
                    {attachments.map((att) => (
                      <div key={att.id} className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5">
                        {att.type.startsWith("image/") && (
                          <img src={att.dataUrl} alt={att.name} className="w-6 h-6 object-cover rounded" />
                        )}
                        <span className="flex-1 text-xs text-slate-700 truncate">{att.name}</span>
                        <span className="text-xs text-slate-400">{formatBytes(att.size)}</span>
                        <button
                          type="button"
                          onClick={() => setAttachments((prev) => prev.filter((a) => a.id !== att.id))}
                          className="p-0.5 hover:bg-slate-200 rounded transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5 text-slate-400" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* 저장 버튼 (step 2) */}
        {step === 2 && (
          <div className="border-t border-slate-100 px-4 py-3 bg-white">
            <button
              type="button"
              onClick={handleSave}
              disabled={!canSave}
              className="w-full py-2.5 rounded-lg text-sm font-semibold transition-colors disabled:opacity-40 disabled:cursor-not-allowed bg-slate-800 text-white hover:bg-slate-700 active:bg-slate-900"
            >
              {needsConversion && conversionRateStr === "" ? "전환율을 입력해주세요" : "저장"}
            </button>
          </div>
        )}
      </DrawerContent>
    </Drawer>
  );
}
