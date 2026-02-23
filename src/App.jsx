import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Apply from "./pages/Apply";
import JobDetail from "./components/JobDetail";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Job Listing Page */}
        <Route path="/" element={<Home />} />

        {/* Job Detail Page */}
        <Route path="/job/:id" element={<JobDetail />} />

        {/* Job Application Page */}
        <Route path="/apply/:id" element={<Apply />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
