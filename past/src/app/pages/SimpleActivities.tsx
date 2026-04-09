import { useState } from "react";
import { Briefcase, Plus, X, Trash2, Search } from "lucide-react";
import { FloatingPageToggle } from "../components/FloatingPageToggle";

interface Contact {
  id: string;
  companyName?: string; // 단체명 (선택)
  contactName: string; // 담당자명 (필수)
}

interface ActivityColumn {
  id: string;
  type: "메일" | "통화" | "우편" | "기타";
}

interface ActivityRecord {
  contactId: string;
  columnId: string;
  date: string;
  author: string;
}

interface Activity {
  id: string;
  upperEvent: string; // 상위 행사
  lowerActivity: string; // 하위 활동명
  contacts: Contact[];
  columns: ActivityColumn[];
  records: ActivityRecord[];
}

// Mock data
const mockActivities: Activity[] = [
  {
    id: "act1",
    upperEvent: "2026 서울국제전시회",
    lowerActivity: "참가업체 모집",
    contacts: [
      { id: "c1", companyName: "삼성전자", contactName: "김철수 부장" },
      { id: "c2", companyName: "LG전자", contactName: "박영희 과장" },
      { id: "c3", contactName: "이민수 대리" },
    ],
    columns: [
      { id: "col1", type: "메일" },
      { id: "col2", type: "통화" },
    ],
    records: [
      { contactId: "c1", columnId: "col1", date: "2026-03-01", author: "이민호" },
      { contactId: "c1", columnId: "col2", date: "2026-02-28", author: "김수진" },
      { contactId: "c3", columnId: "col1", date: "2026-02-27", author: "박민수" },
    ],
  },
  {
    id: "act2",
    upperEvent: "2025 부산박람회",
    lowerActivity: "협찬사 컨택",
    contacts: [
      { id: "c4", companyName: "현대자동차", contactName: "최지원 팀장" },
      { id: "c5", companyName: "SK하이닉스", contactName: "정하늘 부장" },
    ],
    columns: [
      { id: "col3", type: "메일" },
      { id: "col4", type: "우편" },
    ],
    records: [
      { contactId: "c4", columnId: "col3", date: "2026-02-20", author: "최지원" },
    ],
  },
];

export function SimpleActivities() {
  const [activities, setActivities] = useState<Activity[]>(mockActivities);
  const [filteredActivities, setFilteredActivities] = useState<Activity[]>([]);

  // Filter states
  const [selectedUpperEvent, setSelectedUpperEvent] = useState("");
  const [selectedLowerActivity, setSelectedLowerActivity] = useState("");
  const [upperEventSearchTerm, setUpperEventSearchTerm] = useState("");
  const [lowerActivitySearchTerm, setLowerActivitySearchTerm] = useState("");
  const [showUpperEventDropdown, setShowUpperEventDropdown] = useState(false);
  const [showLowerActivityDropdown, setShowLowerActivityDropdown] = useState(false);

  // Modal states
  const [isAddActivityModalOpen, setIsAddActivityModalOpen] = useState(false);
  const [isAddContactModalOpen, setIsAddContactModalOpen] = useState(false);
  const [isAddColumnModalOpen, setIsAddColumnModalOpen] = useState(false);
  const [currentActivityId, setCurrentActivityId] = useState<string | null>(null);

  // Add activity form
  const [newUpperEvent, setNewUpperEvent] = useState("");
  const [newLowerActivity, setNewLowerActivity] = useState("");

  // Add contact form
  const [newCompanyName, setNewCompanyName] = useState("");
  const [newContactName, setNewContactName] = useState("");

  // Add column form
  const [newColumnType, setNewColumnType] = useState<"메일" | "통화" | "우편" | "기타">("메일");

  // Bulk edit
  const [bulkEditActivityId, setBulkEditActivityId] = useState<string | null>(null);
  const [selectedContacts, setSelectedContacts] = useState<Set<string>>(new Set());

  // Cell editing
  const [editingCell, setEditingCell] = useState<{
    activityId: string;
    contactId: string;
    columnId: string;
  } | null>(null);
  const [editDate, setEditDate] = useState("");
  const [editAuthor, setEditAuthor] = useState("");

  // Get unique lower activities from all activities
  const lowerActivityOptions = Array.from(
    new Set(activities.map(act => act.lowerActivity))
  ).sort();

  // Get unique upper events from all activities
  const upperEventOptions = Array.from(
    new Set(activities.map(act => act.upperEvent))
  ).sort();

  // Filtered dropdown options for search (상호 연동)
  const availableUpperEvents = Array.from(
    new Set(activities.map(act => act.upperEvent))
  ).sort();

  const availableLowerActivities = selectedUpperEvent
    ? Array.from(
        new Set(
          activities
            .filter(act => act.upperEvent === selectedUpperEvent)
            .map(act => act.lowerActivity)
        )
      ).sort()
    : Array.from(new Set(activities.map(act => act.lowerActivity))).sort();

  // Search term filtered results
  const filteredUpperEvents = availableUpperEvents.filter(event =>
    event.toLowerCase().includes(upperEventSearchTerm.toLowerCase())
  );

  const filteredLowerActivities = availableLowerActivities.filter(activity =>
    activity.toLowerCase().includes(lowerActivitySearchTerm.toLowerCase())
  );

  // Filter logic
  const handleSearch = () => {
    // 행사선택과 캠페인이 둘 다 선택되어야만 조회 가능
    if (!selectedUpperEvent || !selectedLowerActivity) {
      alert("행사와 캠페인을 모두 입력해주세요.");
      return;
    }

    const results = activities.filter(
      act => act.upperEvent === selectedUpperEvent && act.lowerActivity === selectedLowerActivity
    );

    setFilteredActivities(results);
  };

  const handleResetFilters = () => {
    setSelectedUpperEvent("");
    setSelectedLowerActivity("");
    setUpperEventSearchTerm("");
    setLowerActivitySearchTerm("");
    setFilteredActivities([]);
  };

  const handleSelectUpperEvent = (event: string) => {
    setSelectedUpperEvent(event);
    setUpperEventSearchTerm(event);
    setShowUpperEventDropdown(false);
  };

  const handleSelectLowerActivity = (activity: string) => {
    setSelectedLowerActivity(activity);
    setLowerActivitySearchTerm(activity);
    setShowLowerActivityDropdown(false);
  };

  // Activity CRUD
  const handleAddActivity = () => {
    if (!newUpperEvent || !newLowerActivity.trim()) {
      alert("상위 행사와 하위 활동명을 모두 입력해주세요.");
      return;
    }

    const newActivity: Activity = {
      id: `act${Date.now()}`,
      upperEvent: newUpperEvent,
      lowerActivity: newLowerActivity,
      contacts: [],
      columns: [],
      records: [],
    };

    setActivities([...activities, newActivity]);
    setFilteredActivities([...activities, newActivity]);
    setNewUpperEvent("");
    setNewLowerActivity("");
    setIsAddActivityModalOpen(false);
  };

  const handleDeleteActivity = (activityId: string) => {
    if (!confirm("이 활동을 삭제하시겠습니까?")) return;
    setActivities(activities.filter(act => act.id !== activityId));
    setFilteredActivities(filteredActivities.filter(act => act.id !== activityId));
  };

  // Contact CRUD
  const handleAddContact = () => {
    if (!currentActivityId || !newContactName.trim()) {
      alert("담당자명을 입력해주세요.");
      return;
    }

    const newContact: Contact = {
      id: `c${Date.now()}`,
      companyName: newCompanyName.trim() || undefined,
      contactName: newContactName.trim(),
    };

    setActivities(
      activities.map(act =>
        act.id === currentActivityId
          ? { ...act, contacts: [...act.contacts, newContact] }
          : act
      )
    );
    setFilteredActivities(
      filteredActivities.map(act =>
        act.id === currentActivityId
          ? { ...act, contacts: [...act.contacts, newContact] }
          : act
      )
    );

    setNewCompanyName("");
    setNewContactName("");
    setIsAddContactModalOpen(false);
    setCurrentActivityId(null);
  };

  // Column CRUD
  const handleAddColumn = () => {
    if (!currentActivityId) return;

    const activity = activities.find(act => act.id === currentActivityId);
    if (!activity) return;

    if (activity.columns.length >= 5) {
      alert("최대 5개까지만 컬럼을 추가할 수 있습니다.");
      return;
    }

    const newColumn: ActivityColumn = {
      id: `col${Date.now()}`,
      type: newColumnType,
    };

    setActivities(
      activities.map(act =>
        act.id === currentActivityId
          ? { ...act, columns: [...act.columns, newColumn] }
          : act
      )
    );
    setFilteredActivities(
      filteredActivities.map(act =>
        act.id === currentActivityId
          ? { ...act, columns: [...act.columns, newColumn] }
          : act
      )
    );

    setIsAddColumnModalOpen(false);
    setCurrentActivityId(null);
  };

  const handleDeleteColumn = (activityId: string, columnId: string) => {
    setActivities(
      activities.map(act =>
        act.id === activityId
          ? {
              ...act,
              columns: act.columns.filter(col => col.id !== columnId),
              records: act.records.filter(rec => rec.columnId !== columnId),
            }
          : act
      )
    );
    setFilteredActivities(
      filteredActivities.map(act =>
        act.id === activityId
          ? {
              ...act,
              columns: act.columns.filter(col => col.id !== columnId),
              records: act.records.filter(rec => rec.columnId !== columnId),
            }
          : act
      )
    );
  };

  // Bulk edit
  const handleToggleBulkEdit = (activityId: string) => {
    if (bulkEditActivityId === activityId) {
      setBulkEditActivityId(null);
      setSelectedContacts(new Set());
    } else {
      setBulkEditActivityId(activityId);
      setSelectedContacts(new Set());
    }
  };

  const handleToggleContact = (contactId: string) => {
    const newSet = new Set(selectedContacts);
    if (newSet.has(contactId)) {
      newSet.delete(contactId);
    } else {
      newSet.add(contactId);
    }
    setSelectedContacts(newSet);
  };

  const handleBulkAddActivity = (activityId: string, columnId: string) => {
    if (selectedContacts.size === 0) {
      alert("상대처를 선택해주세요.");
      return;
    }

    const date = prompt("날짜를 입력하세요 (예: 2026-03-03):");
    const author = prompt("작성자를 입력하세요:");

    if (!date || !author) return;

    const newRecords = Array.from(selectedContacts).map(contactId => ({
      contactId,
      columnId,
      date,
      author,
    }));

    setActivities(
      activities.map(act =>
        act.id === activityId
          ? { ...act, records: [...act.records, ...newRecords] }
          : act
      )
    );
    setFilteredActivities(
      filteredActivities.map(act =>
        act.id === activityId
          ? { ...act, records: [...act.records, ...newRecords] }
          : act
      )
    );

    setSelectedContacts(new Set());
    setBulkEditActivityId(null);
  };

  // Cell editing
  const handleCellClick = (activityId: string, contactId: string, columnId: string) => {
    if (bulkEditActivityId === activityId) {
      handleBulkAddActivity(activityId, columnId);
      return;
    }

    const activity = activities.find(act => act.id === activityId);
    if (!activity) return;

    const existingRecord = activity.records.find(
      rec => rec.contactId === contactId && rec.columnId === columnId
    );

    setEditingCell({ activityId, contactId, columnId });
    setEditDate(existingRecord?.date || "");
    setEditAuthor(existingRecord?.author || "");
  };

  const handleSaveCell = () => {
    if (!editingCell || !editDate || !editAuthor) return;

    setActivities(
      activities.map(act => {
        if (act.id !== editingCell.activityId) return act;

        const existingIndex = act.records.findIndex(
          rec =>
            rec.contactId === editingCell.contactId &&
            rec.columnId === editingCell.columnId
        );

        let newRecords = [...act.records];
        if (existingIndex >= 0) {
          newRecords[existingIndex] = {
            contactId: editingCell.contactId,
            columnId: editingCell.columnId,
            date: editDate,
            author: editAuthor,
          };
        } else {
          newRecords.push({
            contactId: editingCell.contactId,
            columnId: editingCell.columnId,
            date: editDate,
            author: editAuthor,
          });
        }

        return { ...act, records: newRecords };
      })
    );

    setFilteredActivities(
      filteredActivities.map(act => {
        if (act.id !== editingCell.activityId) return act;

        const existingIndex = act.records.findIndex(
          rec =>
            rec.contactId === editingCell.contactId &&
            rec.columnId === editingCell.columnId
        );

        let newRecords = [...act.records];
        if (existingIndex >= 0) {
          newRecords[existingIndex] = {
            contactId: editingCell.contactId,
            columnId: editingCell.columnId,
            date: editDate,
            author: editAuthor,
          };
        } else {
          newRecords.push({
            contactId: editingCell.contactId,
            columnId: editingCell.columnId,
            date: editDate,
            author: editAuthor,
          });
        }

        return { ...act, records: newRecords };
      })
    );

    setEditingCell(null);
    setEditDate("");
    setEditAuthor("");
  };

  const handleDeleteCell = (activityId: string, contactId: string, columnId: string) => {
    setActivities(
      activities.map(act =>
        act.id === activityId
          ? {
              ...act,
              records: act.records.filter(
                rec => !(rec.contactId === contactId && rec.columnId === columnId)
              ),
            }
          : act
      )
    );
    setFilteredActivities(
      filteredActivities.map(act =>
        act.id === activityId
          ? {
              ...act,
              records: act.records.filter(
                rec => !(rec.contactId === contactId && rec.columnId === columnId)
              ),
            }
          : act
      )
    );
  };

  const getRecord = (activity: Activity, contactId: string, columnId: string) => {
    return activity.records.find(
      rec => rec.contactId === contactId && rec.columnId === columnId
    );
  };

  const formatContactName = (contact: Contact) => {
    if (contact.companyName) {
      return (
        <div>
          <div className="text-sm text-[#1e293b] font-medium">{contact.companyName}</div>
          <div className="text-xs text-[#64748b]">{contact.contactName}</div>
        </div>
      );
    }
    return <div className="text-sm text-[#1e293b] font-medium">{contact.contactName}</div>;
  };

  return (
    <div
      className="min-h-screen bg-[#f8fafc]"
      style={{ fontFamily: "SUIT, -apple-system, sans-serif" }}
    >
      {/* Top Navbar */}
      <header className="fixed top-0 left-0 right-0 h-14 md:h-16 bg-gradient-to-r from-[#64748b] to-[#94a3b8] shadow-lg z-40">
        <div className="flex items-center h-full px-4 md:px-6">
          <div className="flex items-center gap-2 md:gap-3 text-white">
            <div className="bg-white/10 p-1.5 md:p-2 rounded-lg backdrop-blur-sm">
              <Briefcase size={18} className="md:hidden" />
              <Briefcase size={22} className="hidden md:block" />
            </div>
            <span className="text-sm md:text-lg font-semibold">
              <span className="hidden md:inline">캠페인 관리</span>
              <span className="md:hidden">캠페인 관리</span>
            </span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="pt-14 md:pt-16">
        <div className="max-w-[1440px] mx-auto px-4 md:px-6 py-4 md:py-8">
          <div className="flex flex-col lg:flex-row gap-4 md:gap-6">
            {/* Left Sidebar - Filter Panel */}
            <aside className="w-full lg:w-[300px] flex-shrink-0">
              <div className="bg-white border border-[#e8e8e8] rounded-xl shadow-sm p-4 md:p-5 sticky top-20">
                <div className="flex items-center gap-2 mb-4 pb-3 border-b border-[#e8e8e8]">
                  <Search size={20} className="text-[#64748b]" />
                  <h2 className="text-base md:text-lg font-semibold text-[#1e293b]">
                    캠페인 조회
                  </h2>
                </div>

                <div className="space-y-4">
                  {/* Upper Event Filter */}
                  <div>
                    <label className="block text-sm font-medium text-[#475569] mb-2">
                      행사 선택
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        value={upperEventSearchTerm}
                        onChange={e => setUpperEventSearchTerm(e.target.value)}
                        placeholder="행사명 입력..."
                        className="w-full px-3 py-2 border border-[#cbd5e1] rounded-lg text-sm focus:outline-none focus:border-[#3b82f6] focus:ring-2 focus:ring-[#dbeafe]"
                        onFocus={() => setShowUpperEventDropdown(true)}
                        onBlur={() => setTimeout(() => setShowUpperEventDropdown(false), 200)}
                      />
                      {showUpperEventDropdown && filteredUpperEvents.length > 0 && (
                        <div className="absolute left-0 right-0 top-full mt-1 bg-white border border-[#e8e8e8] rounded-lg shadow-lg z-10 max-h-48 overflow-y-auto">
                          {filteredUpperEvents.map(event => (
                            <div
                              key={event}
                              className="px-3 py-2 text-sm cursor-pointer hover:bg-[#f1f5f9] transition-colors"
                              onMouseDown={() => handleSelectUpperEvent(event)}
                            >
                              {event}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Lower Activity Search */}
                  <div>
                    <label className="block text-sm font-medium text-[#475569] mb-2">
                      캠페인
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        value={lowerActivitySearchTerm}
                        onChange={e => setLowerActivitySearchTerm(e.target.value)}
                        placeholder="캠페인 입력..."
                        className="w-full px-3 py-2 border border-[#cbd5e1] rounded-lg text-sm focus:outline-none focus:border-[#3b82f6] focus:ring-2 focus:ring-[#dbeafe]"
                        onFocus={() => setShowLowerActivityDropdown(true)}
                        onBlur={() => setTimeout(() => setShowLowerActivityDropdown(false), 200)}
                      />
                      {showLowerActivityDropdown && filteredLowerActivities.length > 0 && (
                        <div className="absolute left-0 right-0 top-full mt-1 bg-white border border-[#e8e8e8] rounded-lg shadow-lg z-10 max-h-48 overflow-y-auto">
                          {filteredLowerActivities.map(activity => (
                            <div
                              key={activity}
                              className="px-3 py-2 text-sm cursor-pointer hover:bg-[#f1f5f9] transition-colors"
                              onMouseDown={() => handleSelectLowerActivity(activity)}
                            >
                              {activity}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-2 pt-2">
                    <button
                      onClick={handleSearch}
                      className="flex-1 bg-gradient-to-r from-[#94a3b8] to-[#64748b] hover:from-[#64748b] hover:to-[#475569] text-white py-2 rounded-lg text-sm font-medium transition-all"
                    >
                      조회
                    </button>
                    <button
                      onClick={handleResetFilters}
                      className="flex-1 bg-[#f1f5f9] hover:bg-[#e2e8f0] text-[#475569] py-2 rounded-lg text-sm font-medium transition-all"
                    >
                      초기화
                    </button>
                  </div>
                </div>
              </div>
            </aside>

            {/* Right Content Area */}
            <main className="flex-1 min-w-0">
              {/* Header Row */}
              <div className="flex items-center justify-between mb-4 md:mb-6 gap-3">
                <h1 className="text-xl md:text-2xl font-semibold text-[#1e293b]">
                  캠페인 관리
                </h1>
                <button
                  onClick={() => setIsAddActivityModalOpen(true)}
                  className="bg-gradient-to-r from-[#94a3b8] to-[#64748b] hover:from-[#64748b] hover:to-[#475569] text-white font-medium py-2 px-4 rounded-lg transition-all shadow-md text-sm md:text-base whitespace-nowrap flex items-center gap-2"
                >
                  <Plus size={18} />
                  새 활동 등록
                </button>
              </div>

              {/* Activity Cards */}
              <div className="space-y-6">
                {filteredActivities.length > 0 ? (
                  filteredActivities.map(activity => (
                    <div
                      key={activity.id}
                      className="bg-white border border-[#e8e8e8] rounded-xl shadow-sm overflow-hidden"
                    >
                      {/* Activity Header */}
                      <div className="bg-gradient-to-r from-[#f8fafc] to-[#f1f5f9] border-b-2 border-[#e8e8e8] px-4 md:px-5 py-3 md:py-4">
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-sm md:text-base font-semibold text-[#1e293b]">
                              📋 {activity.upperEvent}
                            </span>
                            <span className="text-[#64748b]">›</span>
                            <span className="text-sm md:text-base font-medium text-[#475569]">
                              {activity.lowerActivity}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => {
                                setCurrentActivityId(activity.id);
                                setIsAddContactModalOpen(true);
                              }}
                              className="bg-[#3b82f6] hover:bg-[#2563eb] text-white text-xs md:text-sm px-3 py-1.5 rounded-lg transition-all flex items-center gap-1"
                            >
                              <Plus size={14} />
                              상대처
                            </button>
                            <button
                              onClick={() => {
                                setCurrentActivityId(activity.id);
                                setIsAddColumnModalOpen(true);
                              }}
                              disabled={activity.columns.length >= 5}
                              className={`${
                                activity.columns.length >= 5
                                  ? "bg-gray-300 cursor-not-allowed"
                                  : "bg-[#3b82f6] hover:bg-[#2563eb]"
                              } text-white text-xs md:text-sm px-3 py-1.5 rounded-lg transition-all flex items-center gap-1`}
                            >
                              <Plus size={14} />
                              컬럼 ({activity.columns.length}/5)
                            </button>
                            <button
                              onClick={() => handleToggleBulkEdit(activity.id)}
                              className={`${
                                bulkEditActivityId === activity.id
                                  ? "bg-[#ef4444] hover:bg-[#dc2626]"
                                  : "bg-[#64748b] hover:bg-[#475569]"
                              } text-white text-xs md:text-sm px-3 py-1.5 rounded-lg transition-all`}
                            >
                              {bulkEditActivityId === activity.id ? "취소" : "다중선택"}
                            </button>
                            <button
                              onClick={() => handleDeleteActivity(activity.id)}
                              className="text-[#ef4444] hover:bg-[#fee2e2] p-1.5 rounded-lg transition-all"
                              title="활동 삭제"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Activity Table */}
                      {activity.contacts.length > 0 || activity.columns.length > 0 ? (
                        <div className="overflow-x-auto">
                          <table className="w-full min-w-[600px]">
                            <thead>
                              <tr className="bg-[#f8fafc] border-b border-[#e8e8e8]">
                                {bulkEditActivityId === activity.id && (
                                  <th className="px-4 py-3 text-left text-xs md:text-sm font-semibold text-[#475569] w-12">
                                    선택
                                  </th>
                                )}
                                <th className="px-4 py-3 text-left text-xs md:text-sm font-semibold text-[#475569] w-48">
                                  상대처/담당자
                                </th>
                                {activity.columns.map(col => (
                                  <th
                                    key={col.id}
                                    className="px-4 py-3 text-center text-xs md:text-sm font-semibold text-[#475569]"
                                  >
                                    <div className="flex items-center justify-center gap-2">
                                      <span>{col.type}</span>
                                      <button
                                        onClick={() =>
                                          handleDeleteColumn(activity.id, col.id)
                                        }
                                        className="text-[#ef4444] hover:bg-[#fee2e2] p-1 rounded transition-colors"
                                        title="컬럼 삭제"
                                      >
                                        <X size={14} />
                                      </button>
                                    </div>
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody>
                              {activity.contacts.length > 0 ? (
                                activity.contacts.map(contact => (
                                  <tr
                                    key={contact.id}
                                    className="border-b border-[#e8e8e8] hover:bg-[#f8fafc] transition-colors"
                                  >
                                    {bulkEditActivityId === activity.id && (
                                      <td className="px-4 py-3 text-center">
                                        <input
                                          type="checkbox"
                                          checked={selectedContacts.has(contact.id)}
                                          onChange={() => handleToggleContact(contact.id)}
                                          className="w-4 h-4 accent-[#64748b] cursor-pointer"
                                        />
                                      </td>
                                    )}
                                    <td className="px-4 py-3">
                                      {formatContactName(contact)}
                                    </td>
                                    {activity.columns.map(col => {
                                      const record = getRecord(
                                        activity,
                                        contact.id,
                                        col.id
                                      );
                                      const isEditing =
                                        editingCell?.activityId === activity.id &&
                                        editingCell?.contactId === contact.id &&
                                        editingCell?.columnId === col.id;

                                      if (isEditing) {
                                        return (
                                          <td key={col.id} className="px-2 py-2">
                                            <div className="flex flex-col gap-1">
                                              <input
                                                type="date"
                                                value={editDate}
                                                onChange={e =>
                                                  setEditDate(e.target.value)
                                                }
                                                className="text-xs px-2 py-1 border border-[#cbd5e1] rounded"
                                              />
                                              <input
                                                type="text"
                                                value={editAuthor}
                                                onChange={e =>
                                                  setEditAuthor(e.target.value)
                                                }
                                                placeholder="작성자"
                                                className="text-xs px-2 py-1 border border-[#cbd5e1] rounded"
                                              />
                                              <div className="flex gap-1">
                                                <button
                                                  onClick={handleSaveCell}
                                                  className="flex-1 bg-[#3b82f6] text-white text-xs py-1 rounded hover:bg-[#2563eb]"
                                                >
                                                  저장
                                                </button>
                                                <button
                                                  onClick={() => {
                                                    setEditingCell(null);
                                                    setEditDate("");
                                                    setEditAuthor("");
                                                  }}
                                                  className="flex-1 bg-[#94a3b8] text-white text-xs py-1 rounded hover:bg-[#64748b]"
                                                >
                                                  취소
                                                </button>
                                              </div>
                                            </div>
                                          </td>
                                        );
                                      }

                                      return (
                                        <td
                                          key={col.id}
                                          className="px-2 py-3 text-center cursor-pointer hover:bg-[#f1f5f9] transition-colors"
                                          onClick={() =>
                                            handleCellClick(
                                              activity.id,
                                              contact.id,
                                              col.id
                                            )
                                          }
                                        >
                                          {record ? (
                                            <div className="group relative">
                                              <div className="text-xs text-[#1e293b]">
                                                {record.date}
                                              </div>
                                              <div className="text-xs text-[#64748b]">
                                                ({record.author})
                                              </div>
                                              <button
                                                onClick={e => {
                                                  e.stopPropagation();
                                                  handleDeleteCell(
                                                    activity.id,
                                                    contact.id,
                                                    col.id
                                                  );
                                                }}
                                                className="absolute top-0 right-0 opacity-0 group-hover:opacity-100 text-[#ef4444] hover:bg-[#fee2e2] p-1 rounded transition-all"
                                              >
                                                <X size={12} />
                                              </button>
                                            </div>
                                          ) : (
                                            <span className="text-[#cbd5e1]">-</span>
                                          )}
                                        </td>
                                      );
                                    })}
                                  </tr>
                                ))
                              ) : (
                                <tr>
                                  <td
                                    colSpan={
                                      activity.columns.length +
                                      1 +
                                      (bulkEditActivityId === activity.id ? 1 : 0)
                                    }
                                    className="px-4 py-8 text-center text-sm text-[#94a3b8]"
                                  >
                                    상대처를 추가해주세요.
                                  </td>
                                </tr>
                              )}
                            </tbody>
                          </table>
                        </div>
                      ) : (
                        <div className="p-8 text-center text-sm text-[#94a3b8]">
                          상대처와 컬럼을 추가하여 기록을 시작하세요.
                        </div>
                      )}

                      {/* Bulk Edit Info */}
                      {bulkEditActivityId === activity.id &&
                        selectedContacts.size > 0 && (
                          <div className="mx-4 mb-4 p-3 bg-[#dbeafe] border border-[#3b82f6] rounded-lg">
                            <p className="text-sm text-[#1e40af]">
                              <strong>{selectedContacts.size}개</strong> 상대처가
                              선택되었습니다. 활동 유형 컬럼을 클릭하여 일괄
                              입력하세요.
                            </p>
                          </div>
                        )}
                    </div>
                  ))
                ) : (
                  <div className="bg-white border border-[#e2e8f0] rounded-xl p-8 md:p-12 text-center">
                    <Search size={48} className="mx-auto text-[#cbd5e1] mb-4" />
                    <p className="text-[#64748b] text-base md:text-lg font-semibold mb-2">
                      캠페인을 조회하세요
                    </p>
                    <p className="text-[#94a3b8] text-sm">
                      왼쪽 패널에서 행사와 캠페인을 입력한 후 조회 버튼을 눌러주세요.
                    </p>
                  </div>
                )}
              </div>
            </main>
          </div>
        </div>
      </div>

      {/* Add Activity Modal */}
      {isAddActivityModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6">
            <h2 className="text-xl font-semibold text-[#1e293b] mb-4">새 활동 등록</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#475569] mb-2">
                  행사 선택 *
                </label>
                <input
                  type="text"
                  value={newUpperEvent}
                  onChange={e => setNewUpperEvent(e.target.value)}
                  placeholder="행사명 입력 또는 선택"
                  list="event-options"
                  className="w-full px-3 py-2 border border-[#cbd5e1] rounded-lg focus:outline-none focus:border-[#3b82f6] focus:ring-2 focus:ring-[#dbeafe]"
                />
                <datalist id="event-options">
                  {upperEventOptions.map(event => (
                    <option key={event} value={event} />
                  ))}
                </datalist>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#475569] mb-2">
                  활동명 *
                </label>
                <input
                  type="text"
                  value={newLowerActivity}
                  onChange={e => setNewLowerActivity(e.target.value)}
                  placeholder="예: 참가업체 모집"
                  className="w-full px-3 py-2 border border-[#cbd5e1] rounded-lg focus:outline-none focus:border-[#3b82f6] focus:ring-2 focus:ring-[#dbeafe]"
                />
              </div>
              <div className="flex gap-2 pt-2">
                <button
                  onClick={handleAddActivity}
                  className="flex-1 bg-gradient-to-r from-[#94a3b8] to-[#64748b] hover:from-[#64748b] hover:to-[#475569] text-white py-2 rounded-lg font-medium"
                >
                  생성
                </button>
                <button
                  onClick={() => {
                    setIsAddActivityModalOpen(false);
                    setNewUpperEvent("");
                    setNewLowerActivity("");
                  }}
                  className="flex-1 bg-[#f1f5f9] hover:bg-[#e2e8f0] text-[#475569] py-2 rounded-lg font-medium"
                >
                  취소
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Contact Modal */}
      {isAddContactModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6">
            <h2 className="text-xl font-semibold text-[#1e293b] mb-4">상대처 추가</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#475569] mb-2">
                  단체명 (선택)
                </label>
                <input
                  type="text"
                  value={newCompanyName}
                  onChange={e => setNewCompanyName(e.target.value)}
                  placeholder="예: 삼성전자"
                  className="w-full px-3 py-2 border border-[#cbd5e1] rounded-lg focus:outline-none focus:border-[#3b82f6] focus:ring-2 focus:ring-[#dbeafe]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#475569] mb-2">
                  담당자명 *
                </label>
                <input
                  type="text"
                  value={newContactName}
                  onChange={e => setNewContactName(e.target.value)}
                  placeholder="예: 김철수 부장"
                  className="w-full px-3 py-2 border border-[#cbd5e1] rounded-lg focus:outline-none focus:border-[#3b82f6] focus:ring-2 focus:ring-[#dbeafe]"
                />
              </div>
              <div className="flex gap-2 pt-2">
                <button
                  onClick={handleAddContact}
                  className="flex-1 bg-gradient-to-r from-[#94a3b8] to-[#64748b] hover:from-[#64748b] hover:to-[#475569] text-white py-2 rounded-lg font-medium"
                >
                  추가
                </button>
                <button
                  onClick={() => {
                    setIsAddContactModalOpen(false);
                    setCurrentActivityId(null);
                    setNewCompanyName("");
                    setNewContactName("");
                  }}
                  className="flex-1 bg-[#f1f5f9] hover:bg-[#e2e8f0] text-[#475569] py-2 rounded-lg font-medium"
                >
                  취소
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Column Modal */}
      {isAddColumnModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6">
            <h2 className="text-xl font-semibold text-[#1e293b] mb-4">컬럼 추가</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#475569] mb-2">
                  활동 유형
                </label>
                <select
                  value={newColumnType}
                  onChange={e =>
                    setNewColumnType(e.target.value as "메일" | "통화" | "우편" | "기타")
                  }
                  className="w-full px-3 py-2 border border-[#cbd5e1] rounded-lg focus:outline-none focus:border-[#3b82f6] focus:ring-2 focus:ring-[#dbeafe]"
                >
                  <option value="메일">메일</option>
                  <option value="통화">통화</option>
                  <option value="우편">우편</option>
                  <option value="기타">기타</option>
                </select>
              </div>
              <div className="flex gap-2 pt-2">
                <button
                  onClick={handleAddColumn}
                  className="flex-1 bg-gradient-to-r from-[#94a3b8] to-[#64748b] hover:from-[#64748b] hover:to-[#475569] text-white py-2 rounded-lg font-medium"
                >
                  추가
                </button>
                <button
                  onClick={() => {
                    setIsAddColumnModalOpen(false);
                    setCurrentActivityId(null);
                  }}
                  className="flex-1 bg-[#f1f5f9] hover:bg-[#e2e8f0] text-[#475569] py-2 rounded-lg font-medium"
                >
                  취소
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Floating Page Toggle */}
      <FloatingPageToggle currentPage="simple" />
    </div>
  );
}