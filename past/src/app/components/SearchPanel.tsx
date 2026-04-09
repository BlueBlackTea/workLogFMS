import { useState } from "react";
import { Search, ChevronDown, ChevronUp } from "lucide-react";

export interface SearchFilters {
  startDate: string;
  endDate: string;
  keyword: string;
  interestKeyword: string;
  event: string;
  team: string;
}

interface SearchPanelProps {
  onSearch: (filters: SearchFilters) => void;
  onReset: () => void;
}

export function SearchPanel({ onSearch, onReset }: SearchPanelProps) {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [keyword, setKeyword] = useState("");
  const [interestKeyword, setInterestKeyword] = useState("");
  const [event, setEvent] = useState("");
  const [eventSearchTerm, setEventSearchTerm] = useState("");
  const [showEventDropdown, setShowEventDropdown] = useState(false);
  const [team, setTeam] = useState("");
  const [teamSearchTerm, setTeamSearchTerm] = useState("");
  const [showTeamDropdown, setShowTeamDropdown] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  // 행사 목록 - 현재 목록에 있는 행사만
  const availableEvents = [
    "행사 외",
    "2026 코리아푸드페스티벌",
    "2026 인천가구박람회(중)",
    "2026 케이펫페어 청주 시즌1",
    "2026 코베 베이비페이(코엑스 4월)",
  ];

  // 소속팀 목록
  const availableTeams = [
    "영업팀",
    "마케팅팀",
    "기획팀",
    "운영팀",
  ];

  const filteredEvents = availableEvents.filter((ev) =>
    ev.toLowerCase().includes(eventSearchTerm.toLowerCase())
  );

  const filteredTeams = availableTeams.filter((t) =>
    t.toLowerCase().includes(teamSearchTerm.toLowerCase())
  );

  const handleSelectEvent = (selectedEvent: string) => {
    setEvent(selectedEvent);
    setEventSearchTerm(selectedEvent);
    setShowEventDropdown(false);
  };

  const handleSelectTeam = (selectedTeam: string) => {
    setTeam(selectedTeam);
    setTeamSearchTerm(selectedTeam);
    setShowTeamDropdown(false);
  };

  const handleSearch = () => {
    onSearch({ startDate, endDate, keyword, interestKeyword, event, team });
    // 모바일에서 조회 버튼 누르면 자동으로 접기
    setIsExpanded(false);
  };

  const handleReset = () => {
    setStartDate("");
    setEndDate("");
    setKeyword("");
    setInterestKeyword("");
    setEvent("");
    setEventSearchTerm("");
    setTeam("");
    setTeamSearchTerm("");
    onReset();
  };

  return (
    <div className="bg-white border border-[#e2e8f0] rounded-xl shadow-sm overflow-hidden">
      {/* Title - 항상 표시 */}
      <div
        className="flex items-center justify-between p-4 md:p-6 md:pb-3 md:border-b md:border-[#e2e8f0] cursor-pointer lg:cursor-default"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <h2 className="text-base md:text-lg font-semibold text-[#1e293b]">
          활동 검색
        </h2>
        {/* 모바일에서만 토글 버튼 표시 */}
        <button className="lg:hidden text-[#64748b] hover:text-[#475569] transition-colors">
          {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </button>
      </div>

      {/* Content - 모바일에서는 접기/펼치기, 데스크톱에서는 항상 표시 */}
      <div
        className={`${isExpanded ? "block" : "hidden"} lg:block p-4 md:p-6 md:pt-4 space-y-4 md:space-y-6`}
      >
        {/* 등록일 */}
        <div>
          <label className="block text-sm font-medium text-[#475569] mb-2">
            등록일
          </label>
          <div className="space-y-2">
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full px-3 py-2 text-sm md:text-base border border-[#cbd5e1] rounded-lg focus:outline-none focus:border-[#3b82f6] focus:ring-2 focus:ring-[#dbeafe] transition-all"
            />
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full px-3 py-2 text-sm md:text-base border border-[#cbd5e1] rounded-lg focus:outline-none focus:border-[#3b82f6] focus:ring-2 focus:ring-[#dbeafe] transition-all"
            />
          </div>
        </div>

        {/* 통합 검색 */}
        <div>
          <label className="block text-sm font-medium text-[#475569] mb-2">
            통합 검색
          </label>
          <input
            type="text"
            placeholder="작성자, 상대처, 내용 등"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            className="w-full px-3 py-2 text-sm md:text-base border border-[#cbd5e1] rounded-lg focus:outline-none focus:border-[#3b82f6] focus:ring-2 focus:ring-[#dbeafe] transition-all placeholder:text-[#94a3b8]"
          />
        </div>

        {/* 업무 키워드 */}
        <div>
          <label className="block text-sm font-medium text-[#475569] mb-2">
            업무 키워드
          </label>
          <input
            type="text"
            placeholder="키워드로 검색"
            value={interestKeyword}
            onChange={(e) => setInterestKeyword(e.target.value)}
            className="w-full px-3 py-2 text-sm md:text-base border border-[#cbd5e1] rounded-lg focus:outline-none focus:border-[#3b82f6] focus:ring-2 focus:ring-[#dbeafe] transition-all placeholder:text-[#94a3b8]"
          />
        </div>

        {/* 행사 선택 */}
        <div>
          <label className="block text-sm font-medium text-[#475569] mb-2">
            행사 선택
          </label>
          <div className="relative">
            <input
              type="text"
              placeholder="행사를 선택하세요"
              value={eventSearchTerm}
              onChange={(e) => setEventSearchTerm(e.target.value)}
              className="w-full px-3 py-2 text-sm md:text-base border border-[#cbd5e1] rounded-lg focus:outline-none focus:border-[#3b82f6] focus:ring-2 focus:ring-[#dbeafe] transition-all placeholder:text-[#94a3b8]"
              onFocus={() => setShowEventDropdown(true)}
              onBlur={() => setShowEventDropdown(false)}
            />
            {showEventDropdown && (
              <div className="absolute z-10 w-full bg-white border border-[#e2e8f0] rounded-b-lg shadow-md max-h-40 overflow-y-auto">
                {filteredEvents.map((ev) => (
                  <div
                    key={ev}
                    className="px-3 py-2 cursor-pointer hover:bg-[#f1f5f9]"
                    onClick={() => handleSelectEvent(ev)}
                  >
                    {ev}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* 소속팀 선택 */}
        <div>
          <label className="block text-sm font-medium text-[#475569] mb-2">
            소속팀 선택
          </label>
          <div className="relative">
            <input
              type="text"
              placeholder="소속팀을 선택하세요"
              value={teamSearchTerm}
              onChange={(e) => setTeamSearchTerm(e.target.value)}
              className="w-full px-3 py-2 text-sm md:text-base border border-[#cbd5e1] rounded-lg focus:outline-none focus:border-[#3b82f6] focus:ring-2 focus:ring-[#dbeafe] transition-all placeholder:text-[#94a3b8]"
              onFocus={() => setShowTeamDropdown(true)}
              onBlur={() => setShowTeamDropdown(false)}
            />
            {showTeamDropdown && (
              <div className="absolute z-10 w-full bg-white border border-[#e2e8f0] rounded-b-lg shadow-md max-h-40 overflow-y-auto">
                {filteredTeams.map((t) => (
                  <div
                    key={t}
                    className="px-3 py-2 cursor-pointer hover:bg-[#f1f5f9]"
                    onClick={() => handleSelectTeam(t)}
                  >
                    {t}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* 버튼 영역 */}
        <div className="flex gap-2 pt-2">
          <button
            onClick={handleSearch}
            className="flex-1 bg-gradient-to-r from-[#94a3b8] to-[#64748b] hover:from-[#64748b] hover:to-[#475569] text-white font-medium py-2 md:py-2.5 px-4 rounded-lg transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 text-sm md:text-base"
          >
            <Search size={18} />
            조회
          </button>
          <button
            onClick={handleReset}
            className="flex-1 bg-[#f1f5f9] hover:bg-[#e2e8f0] text-[#475569] font-medium py-2 md:py-2.5 px-4 rounded-lg transition-all text-sm md:text-base"
          >
            초기화
          </button>
        </div>
      </div>
    </div>
  );
}