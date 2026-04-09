import type {
  CurrentUser,
  EventSeries,
  EventMaster,
  TrackingCode,
  Campaign,
  Counterpart,
  ContactLog,
  MarketingActivity,
} from "./types";

export const MOCK_CURRENT_USER: CurrentUser = {
  id: "user_kim",
  name: "김담당",
};

// ─── 행사구분 (시리즈) ──────────────────────────────────────────────────────
export const MOCK_EVENT_SERIES: EventSeries[] = [
  { id: "ser1", name: "수원 영유아전시" },
  { id: "ser2", name: "서울 반려동물박람회" },
  { id: "ser3", name: "부산 가구·인테리어전시" },
  { id: "ser4", name: "코베 베이비페어" },
];

// ─── 개별 행사 ──────────────────────────────────────────────────────────────
export const MOCK_EVENTS: EventMaster[] = [
  // 수원 영유아전시 (ser1)
  { id: "ev1_1", name: "수원1전시 (2026-03)", seriesId: "ser1", date: "2026-03-15" },
  { id: "ev1_2", name: "수원2전시 (2026-07)", seriesId: "ser1", date: "2026-07-12" },
  { id: "ev1_3", name: "수원3전시 (2026-11)", seriesId: "ser1", date: "2026-11-08" },
  // 서울 반려동물박람회 (ser2)
  { id: "ev2_1", name: "서울펫쇼 Spring (2026-04)", seriesId: "ser2", date: "2026-04-05" },
  { id: "ev2_2", name: "서울펫쇼 Fall (2026-10)", seriesId: "ser2", date: "2026-10-10" },
  // 부산 가구·인테리어 (ser3)
  { id: "ev3_1", name: "부산가구전 상반기 (2026-05)", seriesId: "ser3", date: "2026-05-20" },
  { id: "ev3_2", name: "부산가구전 하반기 (2026-09)", seriesId: "ser3", date: "2026-09-15" },
  // 코베 베이비페어 (ser4)
  { id: "ev4_1", name: "코베 베이비 2026 봄", seriesId: "ser4", date: "2026-03-28" },
  { id: "ev4_2", name: "코베 베이비 2026 가을", seriesId: "ser4", date: "2026-09-26" },
];

// ─── 유입코드 마스터 ────────────────────────────────────────────────────────
export const MOCK_TRACKING_CODES: TrackingCode[] = [
  { id: "tc1", label: "수원1전시 - 인스타 피드", source: "instagram", medium: "social", campaign: "suwon1_2026" },
  { id: "tc2", label: "수원1전시 - 네이버 배너", source: "naver", medium: "display", campaign: "suwon1_2026" },
  { id: "tc3", label: "서울펫쇼 Spring - 인스타 릴스", source: "instagram", medium: "reels", campaign: "spetshow_sp2026" },
  { id: "tc4", label: "서울펫쇼 Spring - 카카오 광고", source: "kakao", medium: "cpc", campaign: "spetshow_sp2026" },
  { id: "tc5", label: "코베 베이비 봄 - 구글 검색", source: "google", medium: "search", campaign: "cobe_baby_sp2026" },
];

// ─── 캠페인 ─────────────────────────────────────────────────────────────────
export const MOCK_CAMPAIGNS: Campaign[] = [
  {
    id: "camp1",
    name: "26년 산부인과 컨택 - 수원",
    description: "수원 지역 산부인과 홍보물 비치 요청 캠페인",
    seriesIds: ["ser1"],
    createdBy: "user_kim",
    createdAt: "2026-02-20T09:00:00",
  },
  {
    id: "camp2",
    name: "26년 소아과·육아카페 컨택",
    description: "수원·코베 연계 영유아 채널 홍보",
    seriesIds: ["ser1", "ser4"],
    createdBy: "user_lee",
    createdAt: "2026-02-25T10:00:00",
  },
  {
    id: "camp3",
    name: "26년 펫샵·동물병원 컨택 - 서울",
    description: "서울 펫쇼 연계 반려동물 채널 컨택",
    seriesIds: ["ser2"],
    createdBy: "user_park",
    createdAt: "2026-03-01T09:00:00",
  },
  {
    id: "camp4",
    name: "26년 인테리어 매장 컨택 - 부산",
    seriesIds: ["ser3"],
    createdBy: "user_kim",
    createdAt: "2026-03-05T11:00:00",
  },
];

// ─── 상대처 ─────────────────────────────────────────────────────────────────
export const MOCK_COUNTERPARTS: Counterpart[] = [
  // camp1 — 산부인과 컨택
  { id: "cp1_1", campaignId: "camp1", name: "수원 아이사랑 산부인과", type: "병원", isCancelled: false },
  { id: "cp1_2", campaignId: "camp1", name: "팔달구 행복한 산부인과", type: "병원", isCancelled: false },
  { id: "cp1_3", campaignId: "camp1", name: "영통 맑은 산부인과", type: "병원", isCancelled: false },
  { id: "cp1_4", campaignId: "camp1", name: "광교 아산 산부인과", type: "병원", isCancelled: false, note: "원장 직접 연락처 확보" },
  { id: "cp1_5", campaignId: "camp1", name: "권선구 참사랑 산부인과", type: "병원", isCancelled: true, cancelledBy: "user_kim", cancelledAt: "2026-03-12T15:00:00" },

  // camp2 — 소아과·육아카페
  { id: "cp2_1", campaignId: "camp2", name: "수원 키즈맘 카페", type: "육아카페", isCancelled: false },
  { id: "cp2_2", campaignId: "camp2", name: "영통 꼬마별 소아과", type: "병원", isCancelled: false },
  { id: "cp2_3", campaignId: "camp2", name: "인계동 아기사랑 소아과", type: "병원", isCancelled: false },
  { id: "cp2_4", campaignId: "camp2", name: "수원 맘앤베이비 커뮤니티", type: "커뮤니티", isCancelled: false },

  // camp3 — 펫샵·동물병원
  { id: "cp3_1", campaignId: "camp3", name: "강남 펫파크", type: "펫샵", isCancelled: false },
  { id: "cp3_2", campaignId: "camp3", name: "홍대 동물사랑병원", type: "동물병원", isCancelled: false },
  { id: "cp3_3", campaignId: "camp3", name: "마포 해피펫", type: "펫샵", isCancelled: false },

  // camp4 — 인테리어 매장
  { id: "cp4_1", campaignId: "camp4", name: "부산 리빙몰 해운대점", type: "인테리어", isCancelled: false },
  { id: "cp4_2", campaignId: "camp4", name: "서면 가구랜드", type: "인테리어", isCancelled: false },
];

// ─── 컨택 기록 ───────────────────────────────────────────────────────────────
export const MOCK_CONTACT_LOGS: ContactLog[] = [
  // cp1_1 — 2회 컨택
  {
    id: "log1", campaignId: "camp1", counterpartId: "cp1_1",
    date: "2026-03-01", events: ["수원1전시 (2026-03)"],
    note: "홍보물 비치 요청, 담당 간호사 응대",
    recordedBy: "user_kim", isCancelled: false,
  },
  {
    id: "log2", campaignId: "camp1", counterpartId: "cp1_1",
    date: "2026-03-10", events: ["수원1전시 (2026-03)", "수원2전시 (2026-07)"],
    note: "수원2전시 추가 안내, 포스터 추가 요청",
    recordedBy: "user_kim", isCancelled: false,
  },
  // cp1_2 — 1회
  {
    id: "log3", campaignId: "camp1", counterpartId: "cp1_2",
    date: "2026-03-01", events: ["수원1전시 (2026-03)"],
    recordedBy: "user_kim", isCancelled: false,
  },
  // cp1_3 — 2회 (1회 취소됨)
  {
    id: "log4", campaignId: "camp1", counterpartId: "cp1_3",
    date: "2026-03-02", events: ["수원1전시 (2026-03)"],
    recordedBy: "user_kim", isCancelled: false,
  },
  {
    id: "log5", campaignId: "camp1", counterpartId: "cp1_3",
    date: "2026-03-11", events: ["수원1전시 (2026-03)", "수원2전시 (2026-07)"],
    note: "잘못된 연락처로 발송됨",
    recordedBy: "user_kim", isCancelled: true,
    cancelledBy: "user_kim", cancelledAt: "2026-03-12T10:00:00",
  },
  // cp1_4 — 1회
  {
    id: "log6", campaignId: "camp1", counterpartId: "cp1_4",
    date: "2026-03-03", events: ["수원1전시 (2026-03)", "수원2전시 (2026-07)", "수원3전시 (2026-11)"],
    note: "원장 직접 응대, 3회 모두 안내 완료",
    recordedBy: "user_kim", isCancelled: false,
  },
  // cp2_1 — camp2 (시리즈 ser1+ser4 혼합)
  {
    id: "log7", campaignId: "camp2", counterpartId: "cp2_1",
    date: "2026-03-05", events: ["수원1전시 (2026-03)", "코베 베이비 2026 봄"],
    note: "두 행사 동시 안내, 게시판 부착 동의",
    recordedBy: "user_lee", isCancelled: false,
  },
  {
    id: "log8", campaignId: "camp2", counterpartId: "cp2_1",
    date: "2026-03-15", events: ["코베 베이비 2026 봄"],
    note: "코베 행사 포스터 추가 요청",
    recordedBy: "user_lee", isCancelled: false,
  },
  // cp3_1 — camp3
  {
    id: "log9", campaignId: "camp3", counterpartId: "cp3_1",
    date: "2026-03-10", events: ["서울펫쇼 Spring (2026-04)"],
    recordedBy: "user_park", isCancelled: false,
  },
  // cp4_1 — camp4
  {
    id: "log10", campaignId: "camp4", counterpartId: "cp4_1",
    date: "2026-03-12", events: ["부산가구전 상반기 (2026-05)"],
    note: "매장 내 배너 거치대 확인 필요",
    recordedBy: "user_kim", isCancelled: false,
  },
];

// ─── 마케팅 활동 로그 ────────────────────────────────────────────────────────
export const MOCK_ACTIVITIES: MarketingActivity[] = [
  {
    id: "act1",
    type: "SNS·콘텐츠",
    event: "수원1전시 (2026-03)",
    date: "2026-03-20",
    team: "마케팅팀",
    author: "김담당",
    content: "행사 D-30 카운트다운 피드. 영유아 제품 비주얼 중심 콘텐츠.",
    snsPlatforms: ["인스타그램"],
    snsFormat: "피드",
    conversionRate: 3.2,
    trackingCodeId: "tc1",
    result: "도달 12,400 / 저장 380 / 링크 클릭 290",
    attachments: [],
  },
  {
    id: "act2",
    type: "광고",
    event: "수원1전시 (2026-03)",
    date: "2026-03-15",
    team: "마케팅팀",
    author: "김담당",
    content: "네이버 GFA 배너 광고. 예산 50만원, 2주 집행.",
    adChannel: "디지털광고(배너/검색)",
    adNote: "네이버 GFA 300x250 배너",
    conversionRate: 1.8,
    trackingCodeId: "tc2",
    result: "노출 340,000 / 클릭 2,200 / 전환 40",
    attachments: [],
  },
  {
    id: "act3",
    type: "PR·언론·인플루언서",
    event: "서울펫쇼 Spring (2026-04)",
    date: "2026-03-28",
    team: "기획팀",
    author: "박기획",
    content: "서울펫쇼 개막 보도자료 배포. 15개 반려동물 전문 매체 발송.",
    prTarget: "펫투데이, 강아지뉴스, 반려동물신문 등 15개 매체",
    prType: "보도자료",
    result: "기사 게재 5건",
    attachments: [],
  },
  {
    id: "act4",
    type: "SNS·콘텐츠",
    event: "서울펫쇼 Spring (2026-04)",
    date: "2026-04-01",
    team: "기획팀",
    author: "박기획",
    content: "강아지 간식 증정 이벤트 릴스 제작. 참여 유도형 콘텐츠.",
    snsPlatforms: ["인스타그램", "페이스북"],
    snsFormat: "릴스·숏폼",
    conversionRate: 5.1,
    trackingCodeId: "tc3",
    result: "조회 48,000 / 공유 620 / 이벤트 참여 1,200",
    attachments: [],
  },
  {
    id: "act5",
    type: "PR·언론·인플루언서",
    event: "서울펫쇼 Spring (2026-04)",
    date: "2026-03-25",
    team: "기획팀",
    author: "박기획",
    content: "반려동물 인플루언서 2명 협찬. 현장 방문 + 피드 게시.",
    prTarget: "@petlover_zzang, @daily_furry",
    prType: "협찬",
    result: "합산 좋아요 3,400 / 저장 870",
    attachments: [],
  },
  {
    id: "act6",
    type: "광고",
    event: "코베 베이비 2026 봄",
    date: "2026-03-10",
    team: "영업팀",
    author: "최영업",
    content: "구글 검색광고. 임산부·육아 키워드 중심, 예산 80만원.",
    adChannel: "디지털광고(배너/검색)",
    adNote: "키워드: 베이비페어, 육아박람회, 임산부선물",
    conversionRate: 2.4,
    trackingCodeId: "tc5",
    result: "클릭 3,100 / 사전등록 52",
    attachments: [],
  },
];
