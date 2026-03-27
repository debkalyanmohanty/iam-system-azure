import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Callback from "./pages/Callback";
import ApprovalCallback from "./pages/ApprovalCallback";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/auth/callback" element={<Callback />} />
        <Route path="/approval/callback" element={<ApprovalCallback />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;