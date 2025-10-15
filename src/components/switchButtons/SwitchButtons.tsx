export default function SwitchButtons() {
  return (
    <div className="flex flex-col items-center pr-20 gap-4">
      <div className="md:flex items-center justify-center gap-4 text-sm text-neutral-500">
        <button className=" p-1 rounded-xl  hover:bg-neutral-50">
          <span className="md:hidden">D</span>
          <span className="hidden md:block">Day</span>
        </button>
        <button className="p-1 rounded-xl  hover:bg-neutral-50">
          <span className="md:hidden">W</span>
          <span className="hidden md:block">Week</span>
        </button>
        <button className="p-1 rounded-xl  hover:bg-neutral-50">
          <span className="md:hidden">M</span>
          <span className="hidden md:block">Month</span>
        </button>
        <button className="p-1 rounded-xl  hover:bg-neutral-50">
          <span className="md:hidden">Y</span>
          <span className="hidden md:block">Year</span>
        </button>
      </div>
    </div>
  );
}
