import { Phone, Mail, Users, FileText, MessageCircle, Share2, Bell, Paperclip, Download } from "lucide-react";

export interface Activity {
  id: string;
  type: "Meeting" | "Call" | "Email" | "KakaoTalk" | "DM" | "기타";
  date: string;
  company: string;
  contact: string;
  content: string;
  keywords: string[];
  author: string;
  team: string;
  followUpDate?: string;
  event?: string;
  attachments?: { name: string; size: string; url: string; }[];
}

type ActivityType = Activity["type"];

const activityConfig: Record<ActivityType, {
  color: string;
  bgColor: string;
  borderColor: string;
  icon: any;
  label: string;
}> = {
  "Meeting": {
    color: "#3b82f6",
    bgColor: "#eff6ff",
    borderColor: "#bfdbfe",
    icon: Users,
    label: "Meeting",
  },
  "Call": {
    color: "#10b981",
    bgColor: "#f0fdf4",
    borderColor: "#bbf7d0",
    icon: Phone,
    label: "Call",
  },
  Email: {
    color: "#f59e0b",
    bgColor: "#fef3c7",
    borderColor: "#fde68a",
    icon: Mail,
    label: "Email",
  },
  "KakaoTalk": {
    color: "#ff6347",
    bgColor: "#fff0f5",
    borderColor: "#ff6347",
    icon: MessageCircle,
    label: "KakaoTalk",
  },
  "DM": {
    color: "#ff6347",
    bgColor: "#fff0f5",
    borderColor: "#ff6347",
    icon: Share2,
    label: "DM",
  },
  "기타": {
    color: "#64748b",
    bgColor: "#f8fafc",
    borderColor: "#cbd5e1",
    icon: FileText,
    label: "기타",
  },
};

interface ActivityCardProps {
  activity: Activity;
  onClick?: () => void;
}

export function ActivityCard({ activity, onClick }: ActivityCardProps) {
  const typeColors: Record<ActivityType, string> = {
    "Meeting": "bg-[#dbeafe] text-[#1e40af]",
    "Call": "bg-[#dcfce7] text-[#15803d]",
    Email: "bg-[#e0e7ff] text-[#4338ca]",
    "KakaoTalk": "bg-[#fff0f5] text-[#ff6347]",
    "DM": "bg-[#fff0f5] text-[#ff6347]",
    기타: "bg-[#f3f4f6] text-[#4b5563]",
  };

  return (
    <div
      onClick={onClick}
      className="bg-white border border-[#e2e8f0] rounded-xl p-4 md:p-5 hover:shadow-lg hover:border-[#cbd5e1] transition-all cursor-pointer"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3 md:mb-4 pb-3 md:pb-4 border-b border-[#f1f5f9]">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`px-2.5 md:px-3 py-1 rounded-md text-xs md:text-sm font-medium ${
              typeColors[activity.type]
            }`}
          >
            {activity.type}
          </span>
          <span className="text-xs md:text-sm text-[#64748b]">{activity.date}</span>
          {activity.event && (
            <span className="px-2 md:px-2.5 py-0.5 md:py-1 bg-[#fef3c7] text-[#d97706] rounded-md text-xs md:text-sm font-medium border border-[#fde68a]">
              {activity.event}
            </span>
          )}
        </div>
        <span className="text-xs md:text-sm text-[#64748b]">작성자: {activity.author}({activity.team})</span>
      </div>

      {/* Body */}
      <div className="space-y-2 md:space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
          <span className="text-xs md:text-sm font-medium text-[#475569] min-w-[60px] md:min-w-[80px]">
            상대처
          </span>
          <span className="text-sm md:text-base text-[#1e293b] font-medium">
            {activity.company}
          </span>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
          <span className="text-xs md:text-sm font-medium text-[#475569] min-w-[60px] md:min-w-[80px]">
            상대담당자
          </span>
          <span className="text-sm md:text-base text-[#1e293b]">{activity.contact}</span>
        </div>
        <div className="flex flex-col sm:flex-row gap-1 sm:gap-3">
          <span className="text-xs md:text-sm font-medium text-[#475569] min-w-[60px] md:min-w-[80px] flex-shrink-0">
            내용
          </span>
          <p className="text-sm md:text-base text-[#475569] leading-relaxed break-words">
            {activity.content}
          </p>
        </div>
      </div>

      {/* Keywords */}
      {activity.keywords && activity.keywords.length > 0 && (
        <div className="mt-3 md:mt-4 pt-3 md:pt-4 border-t border-[#f1f5f9] flex flex-wrap gap-1.5 md:gap-2">
          {activity.keywords.map((keyword, index) => (
            <span
              key={index}
              className="px-2 md:px-2.5 py-0.5 md:py-1 bg-[#f1f5f9] text-[#64748b] rounded-md text-xs md:text-sm"
            >
              #{keyword}
            </span>
          ))}
        </div>
      )}

      {/* Follow-up Alert */}
      {activity.followUpDate && (
        <div className="mt-3 md:mt-4 pt-3 md:pt-4 border-t border-[#f1f5f9] flex items-center gap-2 text-sm text-[#ef4444]">
          <Bell size={16} />
          <span>후속 활동 예정: {activity.followUpDate}</span>
        </div>
      )}

      {/* Attachments */}
      {activity.attachments && activity.attachments.length > 0 && (
        <div className="mt-3 md:mt-4 pt-3 md:pt-4 border-t border-[#f1f5f9] flex flex-wrap gap-1.5 md:gap-2">
          {activity.attachments.map((attachment, index) => (
            <a
              key={index}
              href={attachment.url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-2 md:px-2.5 py-0.5 md:py-1 bg-[#f1f5f9] text-[#64748b] rounded-md text-xs md:text-sm flex items-center gap-1"
            >
              <Paperclip size={14} />
              {attachment.name} ({attachment.size})
            </a>
          ))}
        </div>
      )}
    </div>
  );
}