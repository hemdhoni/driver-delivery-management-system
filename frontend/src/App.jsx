import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import DriverList from "./pages/DriverList";
import JobList from "./pages/JobList";
import AssignDriver from "./pages/AssignDriver";
// import DriverDashboard from "./pages/DriverDashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
         <Route path="/drivers" element={<DriverList />} />
       <Route path="/jobs" element={<JobList />} />
    <Route path="/assign" element={<AssignDriver />} />
         {/*    <Route path="/dashboard" element={<DriverDashboard />} /> */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;