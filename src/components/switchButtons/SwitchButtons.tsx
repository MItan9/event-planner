export interface SwitchButtonProps {
  mode: "day" | "week" | "month" | "year";
  onChange: (next: "day" | "week" | "month" | "year") => void;
}

export default function SwitchButtons({ mode, onChange }: SwitchButtonProps) {
  return (
    <div className="flex flex-col items-center pr-20 gap-4">
      <div className="md:flex items-center justify-center gap-4 text-sm text-neutral-500">
        <button
          onClick={() => onChange("day")}
          className={` p-1 rounded-xl  hover:bg-neutral-50 ${mode === "day" ? "text-black font-semibold bg-neutral-100" : ""}`}
        >
          <span className="md:hidden">D</span>
          <span className="hidden md:block">Day</span>
        </button>
        <button
          onClick={() => onChange("week")}
          className={` p-1 rounded-xl  hover:bg-neutral-50 ${mode === "week" ? "text-black font-semibold bg-neutral-100" : ""}`}
        >
          <span className="md:hidden">W</span>
          <span className="hidden md:block">Week</span>
        </button>
        <button
          onClick={() => onChange("month")}
          className={` p-1 rounded-xl  hover:bg-neutral-50 ${mode === "month" ? "text-black font-semibold bg-neutral-100" : ""}`}
        >
          <span className="md:hidden">M</span>
          <span className="hidden md:block">Month</span>
        </button>
        <button
          onClick={() => onChange("year")}
          className={` p-1 rounded-xl  hover:bg-neutral-50 ${mode === "year" ? "text-black font-semibold bg-neutral-100" : ""}`}
        >
          <span className="md:hidden">Y</span>
          <span className="hidden md:block">Year</span>
        </button>
      </div>
    </div>
  );
}
