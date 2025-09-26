interface InpurProps {
  handleChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
}
export default function Input(props: InpurProps) {
  return (
    <>
      <div className="flex bg-gray-200 rounded-sm  w-3xs justify-center items-center gap-4">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="25"
          height="25"
          viewBox="0 0 20 20"
        >
          <path
            fill="#000000"
            d="M12.2 13.6a7 7 0 1 1 1.4-1.4l5.4 5.4l-1.4 1.4zM3 8a5 5 0 1 0 10 0A5 5 0 0 0 3 8z"
          />
        </svg>
        <input
          type="text"
          className="border-6  border-gray-200 bg-gray-200 outline-none "
          placeholder="Search"
          onChange={props.handleChange}
        />
      </div>
    </>
  );
}
