import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import Scheduler from "./components/Scheduler";
import Details from "./components/Details";
import { Route, Routes } from "react-router";

import BookPage from "./pages/BookPage";
import SchedulePage from "./pages/SchedulePage";
import DetailsPage from "./pages/DetailsPage";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Routes>
        <Route path="/" element={<BookPage />} />
        <Route path="/schedule/:service" element={<SchedulePage />} />
        <Route path="/details" element={<DetailsPage />} />
      </Routes>
    </>
  );
}

export default App;
