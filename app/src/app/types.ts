// ─── 공통 ────────────────────────────────────────────────────────────────────

export interface CurrentUser {
  id: string;
  name: string;
}

// ─── 행사 마스터 ─────────────────────────────────────────────────────────────

/** 행사구분 (시리즈) — 예: "수원 영유아전시 시리즈" */
export interface EventSeries {
  id: string;
  name: string;
}

/** 개별 행사 — 예: "수원1전시 (2026-03)" */
export interface EventMaster {
  id: string;
  name: string;
  seriesId: string; // EventSeries.id
  date?: string;    // 행사 일자 YYYY-MM-DD
}

// ─── 캠페인 관리 (Mode 1) ────────────────────────────────────────────────────

/** 캠페인 — 특정 컨택 행위의 묶음. 다수의 행사구분에 귀속 가능 */
export interface Campaign {
  id: string;
  name: string;
  description?: string;
  seriesIds: string[]; // EventSeries.id[] (다중)
  createdBy: string;   // CurrentUser.id
  createdAt: string;   // ISO string
}

/** 상대처 — 캠페인 내 컨택 대상 1건 */
export interface Counterpart {
  id: string;
  campaignId: string;
  name: string;
  type?: string;  // 병원 / 언론사 / 협찬사 / 인플루언서 등
  note?: string;
  isCancelled: boolean;
  cancelledBy?: string;  // CurrentUser.id
  cancelledAt?: string;  // ISO string
}

/** 컨택 기록 — 특정 상대처에 대한 1회 컨택 이벤트 */
export interface ContactLog {
  id: string;
  campaignId: string;
  counterpartId: string;
  date: string;       // YYYY-MM-DD
  events: string[];   // EventMaster.name[] (이 컨택에서 언급한 행사들)
  note?: string;
  recordedBy: string; // CurrentUser.id (자동 주입)
  isCancelled: boolean;
  cancelledBy?: string;
  cancelledAt?: string;
}

// ─── 마케팅 활동 로그 (Mode 2) ───────────────────────────────────────────────

export type ActivityType = 'SNS·콘텐츠' | '광고' | 'PR·언론·인플루언서';
export type Team = '영업팀' | '마케팅팀' | '기획팀' | '운영팀' | '기타';
export type SNSPlatform = '인스타그램' | '페이스북' | '유튜브' | '기타';
export type SNSFormat = '피드' | '릴스·숏폼' | '스토리' | '영상';
export type AdChannel = '온라인' | '오프라인' | '디지털광고(배너/검색)' | '기타';
export type PRType = '보도자료' | '협찬' | '파트너십·공동프로모션';

/** 내부 유입코드 마스터 (자사 플랫폼 연동 포인트 — 현재는 mock) */
export interface TrackingCode {
  id: string;
  label: string;     // 예: "2026 코리아푸드 - 인스타 피드"
  source?: string;
  medium?: string;
  campaign?: string;
}

/** 첨부파일 (세션 내 메모리 저장 — 향후 백엔드 연동 필요) */
export interface Attachment {
  id: string;
  name: string;
  size: number;    // bytes
  type: string;    // MIME type
  dataUrl: string; // FileReader readAsDataURL 결과
}

export interface MarketingActivity {
  id: string;
  type: ActivityType;
  event: string;   // 행사명 (EventMaster.name)
  date: string;
  team: Team;
  author: string;
  content: string;

  // SNS 전용
  snsPlatforms?: SNSPlatform[];
  snsFormat?: SNSFormat;

  // 광고 전용
  adChannel?: AdChannel;
  adNote?: string;

  // PR 전용
  prTarget?: string;
  prType?: PRType;

  // 성과 — SNS·광고 필수, PR 선택
  conversionRate?: number;    // % (SNS·광고 필수)
  trackingCodeId?: string;    // TrackingCode.id

  result?: string;
  attachments?: Attachment[];
}
