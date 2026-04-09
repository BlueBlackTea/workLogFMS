import { useState, useEffect } from "react";
import { useNavigate } from "react-router";

interface FloatingPageToggleProps {
  currentPage: "detailed" | "simple";
}

export function FloatingPageToggle({ currentPage }: FloatingPageToggleProps) {
  const navigate = useNavigate();
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  // Initialize position safely
  useEffect(() => {
    const updatePosition = () => {
      setPosition({
        x: Math.max(0, window.innerWidth - 150),
        y: Math.max(0, window.innerHeight - 150),
      });
    };

    updatePosition();
    window.addEventListener('resize', updatePosition);
    return () => window.removeEventListener('resize', updatePosition);
  }, []);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX - position.x, y: e.clientY - position.y });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      setPosition({
        x: Math.max(0, Math.min(window.innerWidth - 150, e.clientX - dragStart.x)),
        y: Math.max(0, Math.min(window.innerHeight - 80, e.clientY - dragStart.y)),
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleToggle = () => {
    if (currentPage === "detailed") {
      navigate("/simple");
    } else {
      navigate("/");
    }
  };

  return (
    <div
      style={{
        position: "fixed",
        left: `${position.x}px`,
        top: `${position.y}px`,
        cursor: isDragging ? "grabbing" : "grab",
        zIndex: 1000,
      }}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      <button
        onClick={handleToggle}
        className="bg-gradient-to-r from-[#64748b] to-[#475569] hover:from-[#475569] hover:to-[#334155] text-white font-medium px-4 py-3 rounded-full shadow-2xl transition-all flex items-center gap-2 text-sm whitespace-nowrap"
      >
        {currentPage === "detailed" ? "캠페인 관리 →" : "← 상세 기록"}
      </button>
    </div>
  );
}