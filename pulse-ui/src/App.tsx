import { BrowserRouter, Routes, Route } from "react-router";

import { AppLayout } from "./components/layout/AppLayout";
import { Overview } from "./pages/Overview/Overview";
import { Monitors } from "./pages/Monitors";
import { MonitorDetails } from "./pages/MonitorDetails";

function App() {
  return (
    <BrowserRouter>
      <AppLayout>
        <Routes>
          <Route path="/" element={<Overview />} />
          <Route path="/monitors" element={<Monitors />} />
          <Route path="/monitors/:id" element={<MonitorDetails />} />
        </Routes>
      </AppLayout>
    </BrowserRouter>
  );
}

export default App;
