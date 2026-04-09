import { useState } from "react";
import { Upload, Plus, X, ChevronDown, Tag } from "lucide-react";

interface ActivityModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: any) => void;
}

export function ActivityModal({ isOpen, onClose, onSave }: ActivityModalProps) {
  const [activityType, setActivityType] = useState("");
  const [isScrolledToBottom, setIsScrolledToBottom] = useState(false);
  const [keywordInput, setKeywordInput] = useState("");
  const [contactType, setContactType] = useState<"company" | "individual">("company");
  const [eventName, setEventName] = useState(""); // 행사 선택
  const [formData, setFormData] = useState({
    company: "",
    contacts: [""],
    activityType: "",
    callbackDate: "",
    content: "",
    keywords: [] as string[],
  });

  // 전체 사용자들이 사용한 키워드 누적 데이터 (실제로는 백엔드에서 가져올 데이터)
  const allKeywords = [
    { keyword: "협찬", count: 47 },
    { keyword: "영상", count: 35 },
    { keyword: "인플루언서", count: 28 },
    { keyword: "제휴", count: 24 },
    { keyword: "SNS (보도자료, 외부 채널)", count: 19 },
    { keyword: "시안 전달", count: 15 },
    { keyword: "홍보", count: 12 },
    { keyword: "미팅", count: 9 },
    { keyword: "촬영", count: 8 },
    { keyword: "출연", count: 6 },
    { keyword: "스폰서십", count: 5 },
    { keyword: "광고", count: 4 },
  ];

  const updateContact = (index: number, value: string) => {
    const newContacts = [...formData.contacts];
    newContacts[index] = value;
    setFormData({ ...formData, contacts: newContacts });
  };

  const addContact = () => {
    setFormData({ ...formData, contacts: [...formData.contacts, ""] });
  };

  const removeContact = (index: number) => {
    const newContacts = formData.contacts.filter((_, i) => i !== index);
    setFormData({ ...formData, contacts: newContacts });
  };

  const addKeyword = (keyword: string) => {
    const trimmed = keyword.trim();
    if (trimmed && !formData.keywords.includes(trimmed)) {
      setFormData({ ...formData, keywords: [...formData.keywords, trimmed] });
      setKeywordInput("");
    }
  };

  const removeKeyword = (index: number) => {
    const newKeywords = formData.keywords.filter((_, i) => i !== index);
    setFormData({ ...formData, keywords: newKeywords });
  };

  const handleKeywordKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addKeyword(keywordInput);
    }
  };

  const getSuggestedKeywords = () => {
    if (!keywordInput.trim()) {
      return [];
    }
    return allKeywords
      .filter(kw => 
        kw.keyword.toLowerCase().includes(keywordInput.toLowerCase()) &&
        !formData.keywords.includes(kw.keyword)
      )
      .sort((a, b) => b.count - a.count); // 사용 빈도 높은 순 (내림차순)
  };

  const handleSave = () => {
    onSave({ ...formData, activityType });
    onClose();
  };

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const element = e.currentTarget;
    const isBottom =
      element.scrollHeight - element.scrollTop <= element.clientHeight + 10;
    setIsScrolledToBottom(isBottom);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col relative">
        {/* Header - Sticky */}
        <div className="sticky top-0 bg-gradient-to-r from-[#94a3b8] to-[#64748b] z-10 flex items-center justify-between p-4 md:p-6 rounded-t-2xl">
          <h2 className="text-lg md:text-xl font-semibold text-white">
            대외 활동 등록
          </h2>
        </div>

        {/* Body - Scrollable */}
        <div
          className="p-4 md:p-6 space-y-4 md:space-y-6 overflow-y-auto relative"
          onScroll={handleScroll}
        >
          {/* 상대 구분 - 기업/개인 */}
          <div>
            <label className="block text-sm font-medium text-[#475569] mb-3">
              상대 구분 <span className="text-red-500">*</span>
            </label>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setContactType("company")}
                className={`flex-1 px-4 py-3 rounded-lg border-2 transition-all font-medium ${
                  contactType === "company"
                    ? "border-[#3b82f6] bg-[#eff6ff] text-[#3b82f6]"
                    : "border-[#cbd5e1] text-[#64748b] hover:border-[#94a3b8]"
                }`}
              >
                기업
              </button>
              <button
                type="button"
                onClick={() => setContactType("individual")}
                className={`flex-1 px-4 py-3 rounded-lg border-2 transition-all font-medium ${
                  contactType === "individual"
                    ? "border-[#3b82f6] bg-[#eff6ff] text-[#3b82f6]"
                    : "border-[#cbd5e1] text-[#64748b] hover:border-[#94a3b8]"
                }`}
              >
                개인
              </button>
            </div>
          </div>

          {/* 상대처 */}
          <div>
            <label className="block text-sm font-medium text-[#475569] mb-2">
              상대처 (기업) {contactType === "company" && <span className="text-red-500">*</span>}
            </label>
            <input
              type="text"
              value={formData.company}
              onChange={(e) => setFormData({ ...formData, company: e.target.value })}
              disabled={contactType === "individual"}
              className={`w-full px-3 py-2 border border-[#cbd5e1] rounded-lg focus:outline-none focus:border-[#3b82f6] focus:ring-2 focus:ring-[#dbeafe] transition-all text-sm md:text-base ${
                contactType === "individual" ? "bg-[#f8fafc] text-[#94a3b8] cursor-not-allowed" : ""
              }`}
              required={contactType === "company"}
            />
          </div>

          {/* 상대 담당자 */}
          <div>
            <label className="block text-sm font-medium text-[#475569] mb-2">
              상대 담당자 <span className="text-red-500">*</span>
            </label>
            <div className="space-y-2">
              {formData.contacts.map((contact, index) => (
                <div key={index} className="flex gap-2 flex-nowrap">
                  <input
                    type="text"
                    value={contact}
                    onChange={(e) => updateContact(index, e.target.value)}
                    className="flex-1 min-w-0 px-3 py-2 border border-[#cbd5e1] rounded-lg focus:outline-none focus:border-[#3b82f6] focus:ring-2 focus:ring-[#dbeafe] transition-all text-sm md:text-base"
                    placeholder={`담당자 ${index + 1}`}
                  />
                  {formData.contacts.length > 1 && (
                    <button
                      onClick={() => removeContact(index)}
                      className="flex-shrink-0 w-9 md:w-auto px-2 md:px-3 py-2 border border-[#cbd5e1] rounded-lg hover:border-red-500 hover:text-red-500 hover:bg-red-50 transition-all flex items-center justify-center"
                    >
                      <X size={18} />
                    </button>
                  )}
                </div>
              ))}
              <button
                onClick={addContact}
                className="w-full px-4 py-2 border border-dashed border-[#cbd5e1] rounded-lg hover:border-[#3b82f6] hover:text-[#3b82f6] hover:bg-[#eff6ff] transition-all flex items-center justify-center gap-2 text-sm"
              >
                <Plus size={18} />
                담당자 추가
              </button>
            </div>
          </div>

          {/* 업무활동유형 */}
          <div>
            <label className="block text-sm font-medium text-[#475569] mb-2">
              업무활동유형 <span className="text-red-500">*</span>
            </label>
            <select
              value={activityType}
              onChange={(e) => setActivityType(e.target.value)}
              className="w-full px-3 py-2 border border-[#cbd5e1] rounded-lg focus:outline-none focus:border-[#3b82f6] focus:ring-2 focus:ring-[#dbeafe] transition-all"
              required
            >
              <option value="">선택하세요</option>
              <option value="Meeting">Meeting</option>
              <option value="Call">Call</option>
              <option value="Email">Email</option>
              <option value="KakaoTalk">KakaoTalk</option>
              <option value="DM">DM (Instagram, LinkedIn, etc)</option>
              <option value="기타">기타</option>
            </select>
          </div>

          {/* 업무 키워드 */}
          <div>
            <label className="block text-sm font-medium text-[#475569] mb-2">
              업무 키워드
            </label>
            <div className="relative">
              <input
                type="text"
                value={keywordInput}
                onChange={(e) => setKeywordInput(e.target.value)}
                onKeyDown={handleKeywordKeyDown}
                placeholder="키워드 입력 후 엔터 (예: 영상, 협찬, 인플루언서)"
                className="w-full px-3 py-2 border border-[#cbd5e1] rounded-lg focus:outline-none focus:border-[#3b82f6] focus:ring-2 focus:ring-[#dbeafe] transition-all"
              />
              {/* 제안 키워드 드롭다운 */}
              {getSuggestedKeywords().length > 0 && (
                <div className="absolute left-0 right-0 top-full mt-1 bg-white border border-[#cbd5e1] rounded-lg shadow-lg z-10 max-h-48 overflow-y-auto">
                  {getSuggestedKeywords().map((kwObj, index) => (
                    <div
                      key={index}
                      className="px-3 py-2 cursor-pointer hover:bg-[#eff6ff] hover:text-[#3b82f6] transition-colors text-sm border-b border-[#f0f2f5] last:border-b-0 flex items-center justify-between"
                      onClick={() => {
                        addKeyword(kwObj.keyword);
                      }}
                    >
                      <div className="flex items-center">
                        <Tag size={14} className="inline mr-2 text-[#64748b]" />
                        <span>{kwObj.keyword}</span>
                      </div>
                      <span className="text-xs text-[#94a3b8] ml-2">({kwObj.count})</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
            {/* 등록된 키워드 태그들 */}
            {formData.keywords.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-3">
                {formData.keywords.map((kw, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center gap-1 bg-gradient-to-r from-[#e0e7ff] to-[#dbeafe] text-[#475569] px-3 py-1.5 rounded-full text-sm border border-[#3b82f6]/20"
                  >
                    {kw}
                    <button
                      type="button"
                      className="ml-1 text-[#64748b] hover:text-red-500 transition-colors"
                      onClick={() => removeKeyword(index)}
                    >
                      <X size={14} />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* 행사 선택 */}
          <div>
            <label className="block text-sm font-medium text-[#475569] mb-2">
              행사 선택 <span className="text-red-500">*</span>
            </label>
            <select
              value={eventName}
              onChange={(e) => setEventName(e.target.value)}
              className="w-full px-3 py-2 border border-[#cbd5e1] rounded-lg focus:outline-none focus:border-[#3b82f6] focus:ring-2 focus:ring-[#dbeafe] transition-all"
              required
            >
              <option value="">선택하세요</option>
              <option value="행사 외">행사 외</option>
              <option value="2026 코��아푸드페스티벌">2026 코리아푸드페스티벌</option>
              <option value="2026 인천가구박람회(중)">2026 인천가구박람회(중)</option>
              <option value="2026 케이펫페어 청주 시즌1">2026 케이펫페어 청주 시즌1</option>
              <option value="2026 코베 베이비페이(코엑스 4월)">2026 코베 베이비페이(코엑스 4월)</option>
              <option value="2026 KAF 코리아 애니멀포럼(상)">2026 KAF 코리아 애니멀포럼(상)</option>
              <option value="2026 부산 고카프 벡스코">2026 부산 고카프 벡스코</option>
              <option value="2026 제주경향하우징페어">2026 제주경향하우징페어</option>
            </select>
          </div>

          {/* 업무 내용 */}
          <div>
            <label className="block text-sm font-medium text-[#475569] mb-2">
              업무 내용 <span className="text-red-500">*</span>
            </label>
            <textarea
              rows={5}
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              className="w-full px-3 py-2 border border-[#cbd5e1] rounded-lg focus:outline-none focus:border-[#3b82f6] focus:ring-2 focus:ring-[#dbeafe] transition-all resize-none"
              required
            />
          </div>

          {/* 후속 활동 알림 */}
          <div>
            <label className="block text-sm font-medium text-[#475569] mb-2">
              후속 활동 알림
            </label>
            <input
              type="datetime-local"
              value={formData.callbackDate}
              onChange={(e) =>
                setFormData({ ...formData, callbackDate: e.target.value })
              }
              className="w-full px-3 py-2 border border-[#cbd5e1] rounded-lg focus:outline-none focus:border-[#3b82f6] focus:ring-2 focus:ring-[#dbeafe] transition-all"
            />
          </div>

          {/* 참고 자료 */}
          <div className="pb-4">
            <label className="block text-sm font-medium text-[#475569] mb-2">
              참고 자료
            </label>
            <div className="border-2 border-dashed border-[#cbd5e1] rounded-lg p-6 text-center hover:border-[#3b82f6] hover:bg-[#f8fafc] transition-all cursor-pointer">
              <Upload size={32} className="mx-auto mb-2 text-[#64748b]" />
              <p className="text-sm text-[#64748b]">
                파일을 드래그하거나 클릭하여 업로드
              </p>
            </div>
          </div>
        </div>

        {/* 스크롤 힌트 - 하단 그라데이션 */}
        {!isScrolledToBottom && (
          <div className="absolute bottom-[72px] left-0 right-0 h-16 bg-gradient-to-t from-white via-white/80 to-transparent pointer-events-none flex items-end justify-center pb-2">
            <div className="flex items-center gap-1 text-[#64748b] text-xs animate-bounce">
              <span>아래로 스크롤</span>
              <ChevronDown size={16} />
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="flex gap-2 md:gap-3 justify-end p-4 md:p-6 pt-4 md:pt-6 border-t border-[#e2e8f0] bg-white">
          <button
            onClick={onClose}
            className="px-4 md:px-6 py-2 md:py-2.5 border border-[#cbd5e1] text-[#64748b] rounded-lg hover:bg-[#f8fafc] transition-colors font-medium text-sm md:text-base"
          >
            취소
          </button>
          <button
            onClick={handleSave}
            className="px-4 md:px-6 py-2 md:py-2.5 bg-gradient-to-r from-[#94a3b8] to-[#64748b] hover:from-[#64748b] hover:to-[#475569] text-white rounded-lg transition-all shadow-md hover:shadow-lg font-medium text-sm md:text-base"
          >
            저장
          </button>
        </div>
      </div>
    </div>
  );
}