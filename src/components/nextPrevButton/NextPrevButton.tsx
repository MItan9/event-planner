export default function NextPrevButton (){
    return(
        <div className="flex inline-flex items-center gap-0.5">
            <button
                type="button"
                aria-label="Previous month"
                className="inline-flex h-5 w-5 pb-1 bg-neutral-50 items-center justify-center text-lg rounded-l-xs hover:bg-neutral-200 "
              >
                ‹
              </button>
              <span className="hidden md:flex bg-neutral-50 px-3 text-sm">Today</span>
              <button
              type="button"
              aria-label="Next month"
              className="inline-flex h-5 w-5 pb-1 bg-neutral-50 items-center justify-center text-lg  rounded-r-xs hover:bg-neutral-200 "
            >
              ›
            </button>
        </div>
    )
}