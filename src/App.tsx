import { useState } from "react";
import "./App.css";
import MonthlyCalendar from "./components/Calendar/MonthlyCalendar";
import { createDate } from "./utils/createDate";
import { createMonth } from "./utils/createMonth";

console.log('createMonth', createMonth({locale: 'en-US'}).createMonthDays());


function App() {
  return (
    <>
      {/* <MonthlyCalendar /> */}
    </>
  );
}

export default App;
