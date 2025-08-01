import React, { useState, useEffect } from "react";
import { Route, Routes, useNavigate } from "react-router-dom";
import Home from "./pages/home/Home";
import Contact from "./pages/contactUs/Contact";
import Newcomplex from "./pages/newComplex/Newcomplex";
import Oldcomplex from "./pages/oldComplex/Oldcomplex";
import Signup from "./components/Signup";
import SlotBooking from "./components/SlotBooking";
import MoreEvents from "./pages/More events/MoreEventsPage";
import Login from "./components/Loginhere";
import AdminDashboard from "./components/AdminDashboard";

function App() {
  const [userProfile, setUserProfile] = useState(() => {
    // Retrieve userProfile from localStorage on load
    const savedProfile = localStorage.getItem("userProfile");
    return savedProfile ? JSON.parse(savedProfile) : null;
  });

  const navigate = useNavigate();

  useEffect(() => {
    // Store userProfile in localStorage whenever it changes
    if (userProfile) {
      localStorage.setItem("userProfile", JSON.stringify(userProfile));
    } else {
      localStorage.removeItem("userProfile");
    }
  }, [userProfile]);

  const handleLogout = () => {
    setUserProfile(null); // Clear userProfile state
    localStorage.removeItem("userProfile"); // Remove from localStorage
    navigate("/"); // Redirect to login page
  };

  return (
    <>
      <Routes>
        <Route path="/" element={<Login setUserProfile={setUserProfile} />} />
        <Route path="/home" element={<Home userProfile={userProfile}  handleLogout={handleLogout} />} />
        <Route path="/contact" element={<Contact userProfile={userProfile}  handleLogout={handleLogout} />} />
        <Route path="/new-complex" element={<Newcomplex userProfile={userProfile}  handleLogout={handleLogout} />} />
        <Route path="/old-complex" element={<Oldcomplex userProfile={userProfile}  handleLogout={handleLogout} />} />
        <Route path="/signup" element={<Signup setUserProfile={setUserProfile} />} />
        <Route path="/slot-booking" element={<SlotBooking userProfile={userProfile}  handleLogout={handleLogout} />} />
        <Route path="/more-events" element={<MoreEvents userProfile={userProfile}  handleLogout={handleLogout} />} />
        <Route path="/admin" element={<AdminDashboard userProfile={userProfile}  handleLogout={handleLogout} />} />
      </Routes>
    </>
  );
}

export default App;
