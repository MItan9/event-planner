interface ButtonProps {
  onClick?: () => void;
}

export default function Button(props: ButtonProps) {
  return (
    <button
      className="p-2 bg-gray-600 hover:bg-gray-700 rounded-md transition-colors w-12 justify-center items-center flex"
      onClick={props.onClick}
    >
      <svg
        className="w-6 h-6 text-white dark:text-white"
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
        width="22"
        height="22"
        fill="none"
        viewBox="0 0 24 24"
      >
        <path
          stroke="currentColor"
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="3"
          d="M5 12h14m-7 7V5"
        />
      </svg>
    </button>
  );
}
