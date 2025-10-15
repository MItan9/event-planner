
export interface NextPrevButtonProps {
    onPrev: () => void;
    onNext: () => void;
    onToday?: () => void;
}


export default function NextPrevButton(props: NextPrevButtonProps) {

    return (
    <div className="flex inline-flex items-center gap-0.5">
      <button
        type="button"
        aria-label="Previous month"
        onClick={props.onPrev}
        className="inline-flex h-5 w-5 pb-1 bg-neutral-50 items-center justify-center text-lg rounded-l-xs hover:bg-neutral-200 "
      >
        ‹
      </button>
        <button
            type="button"
            aria-label="Today"
            onClick={props.onToday}
            className="hidden md:flex bg-neutral-50 px-3 text-sm hover:bg-neutral-200"
        >
            Today
        </button>

      <button
        type="button"
        aria-label="Next month"
        onClick={props.onNext}
        className="inline-flex h-5 w-5 pb-1 bg-neutral-50 items-center justify-center text-lg  rounded-r-xs hover:bg-neutral-200 "
      >
        ›
      </button>
    </div>
  );
}
