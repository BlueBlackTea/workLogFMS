import { createContext, useContext, useState, type ReactNode } from "react";
import type {
  CurrentUser,
  EventSeries,
  EventMaster,
  TrackingCode,
  Campaign,
  Counterpart,
  ContactLog,
  MarketingActivity,
} from "../types";
import {
  MOCK_CURRENT_USER,
  MOCK_EVENT_SERIES,
  MOCK_EVENTS,
  MOCK_TRACKING_CODES,
  MOCK_CAMPAIGNS,
  MOCK_COUNTERPARTS,
  MOCK_CONTACT_LOGS,
  MOCK_ACTIVITIES,
} from "../mockData";

interface AppContextValue {
  // 현재 유저 (향후 실 인증으로 교체)
  currentUser: CurrentUser;

  // 행사 마스터
  eventSeries: EventSeries[];
  events: EventMaster[];
  addEventSeries: (name: string) => void;
  removeEventSeries: (id: string) => void;
  addEvent: (name: string, seriesId: string, date?: string) => void;
  removeEvent: (id: string) => void;

  // 유입코드 (자사 플랫폼 연동 포인트 — 현재 mock)
  trackingCodes: TrackingCode[];

  // 캠페인
  campaigns: Campaign[];
  addCampaign: (name: string, seriesIds: string[], description?: string) => Campaign;
  updateCampaign: (id: string, patch: Partial<Campaign>) => void;

  // 상대처
  counterparts: Counterpart[];
  addCounterpart: (campaignId: string, name: string, type?: string) => void;
  addCounterpartsBulk: (campaignId: string, names: string[]) => void;
  cancelCounterpart: (id: string) => void;
  restoreCounterpart: (id: string) => void;
  updateCounterpart: (id: string, patch: Partial<Counterpart>) => void;

  // 컨택 기록
  contactLogs: ContactLog[];
  addContactLog: (campaignId: string, counterpartId: string, date: string, events: string[], note?: string) => void;
  cancelContactLog: (id: string) => void;
  restoreContactLog: (id: string) => void;

  // 마케팅 활동 로그
  activities: MarketingActivity[];
  setActivities: React.Dispatch<React.SetStateAction<MarketingActivity[]>>;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppContextProvider({ children }: { children: ReactNode }) {
  const [currentUser] = useState<CurrentUser>(MOCK_CURRENT_USER);
  const [eventSeries, setEventSeries] = useState<EventSeries[]>(MOCK_EVENT_SERIES);
  const [events, setEvents] = useState<EventMaster[]>(MOCK_EVENTS);
  const [trackingCodes] = useState<TrackingCode[]>(MOCK_TRACKING_CODES);
  const [campaigns, setCampaigns] = useState<Campaign[]>(MOCK_CAMPAIGNS);
  const [counterparts, setCounterparts] = useState<Counterpart[]>(MOCK_COUNTERPARTS);
  const [contactLogs, setContactLogs] = useState<ContactLog[]>(MOCK_CONTACT_LOGS);
  const [activities, setActivities] = useState<MarketingActivity[]>(MOCK_ACTIVITIES);

  // ── 행사구분 ──────────────────────────────────────────────────────────────
  function addEventSeries(name: string) {
    const trimmed = name.trim();
    if (!trimmed) return;
    setEventSeries((prev) => [...prev, { id: `ser_${Date.now()}`, name: trimmed }]);
  }

  function removeEventSeries(id: string) {
    setEventSeries((prev) => prev.filter((s) => s.id !== id));
    setEvents((prev) => prev.filter((e) => e.seriesId !== id));
  }

  // ── 행사 ──────────────────────────────────────────────────────────────────
  function addEvent(name: string, seriesId: string, date?: string) {
    const trimmed = name.trim();
    if (!trimmed) return;
    setEvents((prev) => [...prev, { id: `ev_${Date.now()}`, name: trimmed, seriesId, date }]);
  }

  function removeEvent(id: string) {
    const eventName = events.find((e) => e.id === id)?.name;
    setEvents((prev) => prev.filter((e) => e.id !== id));
    if (eventName) {
      // 컨택 로그에서 해당 행사명 제거
      setContactLogs((prev) =>
        prev.map((log) => ({
          ...log,
          events: log.events.filter((n) => n !== eventName),
        }))
      );
      // 활동 로그 행사명 초기화
      setActivities((prev) =>
        prev.map((act) => (act.event === eventName ? { ...act, event: "" } : act))
      );
    }
  }

  // ── 캠페인 ──────────────────────────────────────────────────────────────
  function addCampaign(name: string, seriesIds: string[], description?: string): Campaign {
    const newCampaign: Campaign = {
      id: `camp_${Date.now()}`,
      name: name.trim(),
      description,
      seriesIds,
      createdBy: currentUser.id,
      createdAt: new Date().toISOString(),
    };
    setCampaigns((prev) => [...prev, newCampaign]);
    return newCampaign;
  }

  function updateCampaign(id: string, patch: Partial<Campaign>) {
    setCampaigns((prev) => prev.map((c) => (c.id === id ? { ...c, ...patch } : c)));
  }

  // ── 상대처 ──────────────────────────────────────────────────────────────
  function addCounterpart(campaignId: string, name: string, type?: string) {
    const trimmed = name.trim();
    if (!trimmed) return;
    setCounterparts((prev) => [
      ...prev,
      { id: `cp_${Date.now()}_${Math.random().toString(36).slice(2)}`, campaignId, name: trimmed, type, isCancelled: false },
    ]);
  }

  function addCounterpartsBulk(campaignId: string, names: string[]) {
    const now = Date.now();
    const newOnes: Counterpart[] = names
      .map((n) => n.trim())
      .filter(Boolean)
      .map((name, i) => ({
        id: `cp_${now}_${i}`,
        campaignId,
        name,
        isCancelled: false,
      }));
    setCounterparts((prev) => [...prev, ...newOnes]);
  }

  function cancelCounterpart(id: string) {
    setCounterparts((prev) =>
      prev.map((cp) =>
        cp.id === id
          ? { ...cp, isCancelled: true, cancelledBy: currentUser.id, cancelledAt: new Date().toISOString() }
          : cp
      )
    );
  }

  function restoreCounterpart(id: string) {
    setCounterparts((prev) =>
      prev.map((cp) =>
        cp.id === id ? { ...cp, isCancelled: false, cancelledBy: undefined, cancelledAt: undefined } : cp
      )
    );
  }

  function updateCounterpart(id: string, patch: Partial<Counterpart>) {
    setCounterparts((prev) => prev.map((cp) => (cp.id === id ? { ...cp, ...patch } : cp)));
  }

  // ── 컨택 기록 ────────────────────────────────────────────────────────────
  function addContactLog(campaignId: string, counterpartId: string, date: string, evts: string[], note?: string) {
    const newLog: ContactLog = {
      id: `log_${Date.now()}`,
      campaignId,
      counterpartId,
      date,
      events: evts,
      note,
      recordedBy: currentUser.id,
      isCancelled: false,
    };
    setContactLogs((prev) => [...prev, newLog]);
  }

  function cancelContactLog(id: string) {
    setContactLogs((prev) =>
      prev.map((log) =>
        log.id === id
          ? { ...log, isCancelled: true, cancelledBy: currentUser.id, cancelledAt: new Date().toISOString() }
          : log
      )
    );
  }

  function restoreContactLog(id: string) {
    setContactLogs((prev) =>
      prev.map((log) =>
        log.id === id ? { ...log, isCancelled: false, cancelledBy: undefined, cancelledAt: undefined } : log
      )
    );
  }

  return (
    <AppContext.Provider
      value={{
        currentUser,
        eventSeries,
        events,
        addEventSeries,
        removeEventSeries,
        addEvent,
        removeEvent,
        trackingCodes,
        campaigns,
        addCampaign,
        updateCampaign,
        counterparts,
        addCounterpart,
        addCounterpartsBulk,
        cancelCounterpart,
        restoreCounterpart,
        updateCounterpart,
        contactLogs,
        addContactLog,
        cancelContactLog,
        restoreContactLog,
        activities,
        setActivities,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useAppContext must be used within AppContextProvider");
  return ctx;
}
