import './App.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Secure from "./components/Secure";
import Home from './pages/Home';
import Dashboard from "./pages/Dashboard"
import ApplicationDetails from "./pages/ApplicationDetails"
import UserDashboard from "./pages/UserDashboard";
function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ✅ Public Route */}
        <Route path="/" element={<Home />} />

        {/* ✅ Protected Routes */}
        <Route path="/dashboard/*" element={<Dashboard />} />
        <Route path="/user" element={<UserDashboard />} />

        <Route path="/application/:id" element={<ApplicationDetails />} />


      </Routes>
    </BrowserRouter>
  );
}

export default App;