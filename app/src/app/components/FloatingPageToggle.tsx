import { useState, useEffect } from "react";
import { useNavigate } from "react-router";

interface FloatingPageToggleProps {
  currentPage: "log" | "campaign";
}

export function FloatingPageToggle({ currentPage }: FloatingPageToggleProps) {
  const navigate = useNavigate();
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [hasDragged, setHasDragged] = useState(false);

  useEffect(() => {
    const updatePosition = () => {
      setPosition({
        x: Math.max(0, window.innerWidth - 160),
        y: Math.max(0, window.innerHeight - 160),
      });
    };
    updatePosition();
    window.addEventListener("resize", updatePosition);
    return () => window.removeEventListener("resize", updatePosition);
  }, []);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setHasDragged(false);
    setDragStart({ x: e.clientX - position.x, y: e.clientY - position.y });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    setHasDragged(true);
    setPosition({
      x: Math.max(0, Math.min(window.innerWidth - 160, e.clientX - dragStart.x)),
      y: Math.max(0, Math.min(window.innerHeight - 80, e.clientY - dragStart.y)),
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleClick = () => {
    if (hasDragged) return;
    if (currentPage === "log") {
      navigate("/campaign");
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
      onClick={handleClick}
    >
      <button className="bg-gradient-to-r from-slate-500 to-slate-600 hover:from-slate-600 hover:to-slate-700 text-white font-medium px-4 py-3 rounded-full shadow-2xl transition-all flex items-center gap-2 text-sm whitespace-nowrap select-none">
        {currentPage === "log" ? "캠페인 관리 →" : "← 활동 로그"}
      </button>
    </div>
  );
}
