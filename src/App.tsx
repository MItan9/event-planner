import { useState } from "react";
import "./App.css";
import MonthlyCalendar from "./components/Calendar/MonthlyCalendar";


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
