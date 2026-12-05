import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import History from "./pages/History";
import Settings from "./pages/Settings";
import AdminDashboard from "./pages/AdminDashboard";
import ForgotPassword from "./pages/ForgotPassword.jsx";
import Feedback from "./pages/Feedback.jsx";


function App() {

  return (
      <BrowserRouter>

        <Routes>

          <Route
              path="/" element={<Login />}
          />
          <Route
              path="/login" element={<Login/>}/>

          <Route
              path="/register"
              element={<Register />}
          />



          <Route
              path="/forgot-password"
              element={<ForgotPassword />}
          />

          <Route
              path="/dashboard"
              element={<Dashboard />}
          />

          <Route
              path="/history"
              element={<History />}
          />

          <Route
              path="/settings"
              element={<Settings />}
          />

          <Route
              path="/feedback"
              element={<Feedback />}
          />







          <Route
              path="/admin"
              element={<AdminDashboard />}
          />

        </Routes>

      </BrowserRouter>
  );
}

export default App;