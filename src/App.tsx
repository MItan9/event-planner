import { useState } from "react";
import "./App.css";
// import { MonthlyCalendar } from "./components/Calendar/MonthlyCalendar";
import MonthlyCalendar from "./components/Calendar/MonthlyCalendar";
import { createYear } from "./utils/createYear";

console.log("createYear", createYear({ locale: "en-US" }).createYaerMonths());

function App() {
  const [selectedDate, setSelectedDate] = useState(new Date());

  return (
    <>
      {/* <MonthlyCalendar locale='en' selectDate={selectDate} selectedDate={selectedDate}/> */}
      <MonthlyCalendar />
    </>
  );
}

export default App;
