import { useState } from "react";
import { Briefcase, Plus } from "lucide-react";
import { ActivityCard, Activity } from "../components/ActivityCard";
import { SearchPanel, SearchFilters } from "../components/SearchPanel";
import { ActivityModal } from "../components/ActivityModal";
import { FloatingPageToggle } from "../components/FloatingPageToggle";

// Mock data
const mockActivities: Activity[] = [
  {
    id: "1",
    type: "Meeting",
    date: "2026-02-26",
    company: "그린캠핑랜드",
    contact: "김자연 대표",
    content: "제휴 미팅. 전시회 참관객 대상 캠핑장 할인 프로모션 협업 제안 받음. 상호 마케팅 협력 방안 논의",
    keywords: ["제휴", "프로모션", "할인"],
    author: "이민호",
    team: "영업팀",
    followUpDate: "2026-03-05 14:00",
    event: "행사 외",
  },
  {
    id: "2",
    type: "Call",
    date: "2026-02-25",
    company: "비전미디어",
    contact: "박영상 감독",
    content: "전시회 현장 촬영본 편집 수정 요청. 오프닝 장면 길이 조정 및 인터뷰 자막 재배치 필요",
    keywords: ["영상편집", "촬영", "수정요청"],
    author: "김수진",
    team: "마케팅팀",
    event: "2026 코리아푸드페스티벌",
  },
  {
    id: "6",
    type: "DM",
    date: "2026-02-24",
    company: "인플루언서",
    contact: "정소미 (@somi_daily)",
    content: "전시회 SNS 홍보 협업 미팅. 인스타그램 릴스 3편 및 블로그 리뷰 1편 제작 논의. 초청권 10매 제공 예정",
    keywords: ["인플루언서", "SNS홍보", "릴스"],
    author: "김수진",
    team: "마케팅팀",
    event: "2026 인천가구박람회(중)",
  },
  {
    id: "3",
    type: "Email",
    date: "2026-02-23",
    company: "테크노하우스",
    contact: "최기술 부장",
    content: "부스 디자인 시안 확인 요청 메일 발송. A홀 32번 부스 배치도 및 전기 용량 안내",
    keywords: ["부스디자인", "참가업체", "배치도"],
    author: "박민수",
    team: "기획팀",
    attachments: [
      { name: "A홀_32번부스_배치도.pdf", size: "2.3 MB", url: "#" },
    ],
    event: "2026 케이펫페어 청주 시즌1",
  },
  {
    id: "4",
    type: "Meeting",
    date: "2026-02-22",
    company: "굿즈팩토리",
    contact: "정협찬 팀장",
    content: "전시회 기념품 협찬 검토 미팅. 에코백 500개 및 텀블러 300개 협찬 제안 논의",
    keywords: ["협찬", "기념품", "굿즈"],
    author: "최지원",
    team: "영업팀",
    event: "2026 코베 베이비페이(코엑스 4월)",
  },
  {
    id: "5",
    type: "Call",
    date: "2026-02-21",
    company: "디지털이노베이션",
    contact: "이기술 이사",
    content: "기술 협약 관련 통화. 전시회 앱 개발 협업 및 데이터 연동 방안 논의. 다음주 재논의 예정",
    keywords: ["기술협약", "협업", "앱개발"],
    author: "이민호",
    team: "영업팀",
    event: "행사 외",
  },
];

export function DetailedActivities() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filteredActivities, setFilteredActivities] = useState<Activity[]>(mockActivities);

  const handleSearch = (filters: SearchFilters) => {
    let results = [...mockActivities];

    // 등록일 필터링
    if (filters.startDate) {
      results = results.filter(activity => activity.date >= filters.startDate);
    }
    if (filters.endDate) {
      results = results.filter(activity => activity.date <= filters.endDate);
    }

    // 통합 검색 (작성자, 상대처, 내용)
    if (filters.keyword) {
      const keyword = filters.keyword.toLowerCase();
      results = results.filter(activity =>
        activity.author.toLowerCase().includes(keyword) ||
        activity.company.toLowerCase().includes(keyword) ||
        activity.contact.toLowerCase().includes(keyword) ||
        activity.content.toLowerCase().includes(keyword)
      );
    }

    // 업무 키워드 필터링
    if (filters.interestKeyword) {
      const keyword = filters.interestKeyword.toLowerCase();
      results = results.filter(activity =>
        activity.keywords.some(k => k.toLowerCase().includes(keyword))
      );
    }

    // 행사 필터링
    if (filters.event) {
      results = results.filter(activity => activity.event === filters.event);
    }

    // 소속팀 필터링
    if (filters.team) {
      results = results.filter(activity => activity.team === filters.team);
    }

    setFilteredActivities(results);
  };

  const handleReset = () => {
    setFilteredActivities(mockActivities);
  };

  const handleSave = (data: any) => {
    console.log("Save activity:", data);
  };

  return (
    <div className="min-h-screen bg-[#f8fafc]" style={{ fontFamily: "SUIT, -apple-system, sans-serif" }}>
      {/* Top Navbar */}
      <header className="fixed top-0 left-0 right-0 h-14 md:h-16 bg-gradient-to-r from-[#64748b] to-[#94a3b8] shadow-lg z-40">
        <div className="flex items-center h-full px-4 md:px-6">
          <div className="flex items-center gap-2 md:gap-3 text-white">
            <div className="bg-white/10 p-1.5 md:p-2 rounded-lg backdrop-blur-sm">
              <Briefcase size={18} className="md:hidden" />
              <Briefcase size={22} className="hidden md:block" />
            </div>
            <span className="text-sm md:text-lg font-semibold">
              <span className="hidden md:inline">임직원 업무 활동 관리 - 상세 기록</span>
              <span className="md:hidden">상세 기록</span>
            </span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="pt-14 md:pt-16">
        <div className="max-w-[1440px] mx-auto px-4 md:px-6 py-4 md:py-8">
          <div className="flex flex-col lg:flex-row gap-4 md:gap-6">
            {/* Left Sidebar - Search Panel */}
            <aside className="w-full lg:w-[300px] flex-shrink-0">
              <SearchPanel onSearch={handleSearch} onReset={handleReset} />
            </aside>

            {/* Right Content Area */}
            <main className="flex-1 min-w-0">
              {/* Header Row */}
              <div className="flex items-center justify-between mb-4 md:mb-6 gap-3">
                <h1 className="text-xl md:text-2xl font-semibold text-[#1e293b]">
                  대외 활동 목록
                </h1>
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="bg-gradient-to-r from-[#94a3b8] to-[#64748b] hover:from-[#64748b] hover:to-[#475569] text-white font-medium py-2 md:py-2.5 px-3 md:px-6 rounded-lg transition-all shadow-md hover:shadow-lg flex items-center gap-1.5 md:gap-2 text-sm md:text-base whitespace-nowrap"
                >
                  <Plus size={18} className="md:hidden" />
                  <Plus size={20} className="hidden md:block" />
                  <span className="hidden sm:inline">대외 활동 등록</span>
                  <span className="sm:hidden">등록</span>
                </button>
              </div>

              {/* Activity Cards */}
              <div className="space-y-3 md:space-y-4">
                {filteredActivities.length > 0 ? (
                  filteredActivities.map((activity) => (
                    <ActivityCard
                      key={activity.id}
                      activity={activity}
                      onClick={() => console.log("Card clicked:", activity.id)}
                    />
                  ))
                ) : (
                  <div className="bg-white border border-[#e2e8f0] rounded-xl p-8 md:p-12 text-center">
                    <p className="text-[#64748b] text-base md:text-lg">검색 결과가 없습니다.</p>
                    <p className="text-[#94a3b8] text-sm mt-2">다른 검색 조건을 시도해보세요.</p>
                  </div>
                )}
              </div>
            </main>
          </div>
        </div>
      </div>

      {/* Modal */}
      <ActivityModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
      />

      {/* Floating Page Toggle */}
      <FloatingPageToggle currentPage="detailed" />
    </div>
  );
}