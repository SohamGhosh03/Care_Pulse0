import React, { useContext, useEffect } from "react";
import "./App.css";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Home from "./Pages/Home";
import Appointment from "./Pages/Appointment";
import AboutUs from "./Pages/AboutUs";
import Register from "./Pages/Register";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";
import { Context } from "./main";
import Login from "./Pages/Login";
import AdminLogin from "./Pages/AdminLogin";

const AppContent = () => {
  const { setIsAuthenticated, setUser } = useContext(Context);
  const location = useLocation();

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        if (location.pathname.startsWith("/admin")) {
          // Admin path
          const res = await axios.get("http://localhost:4000/api/v1/admin/me", {
            withCredentials: true,
          });
          setIsAuthenticated(true);
          setUser(res.data.admin); // assuming backend sends admin: {}
        } else {
          // Normal patient path
          const res = await axios.get("http://localhost:4000/api/v1/user/patient/me", {
            withCredentials: true,
          });
          setIsAuthenticated(true);
          setUser(res.data.user); // assuming backend sends user: {}
        }
      } catch (error) {
        setIsAuthenticated(false);
        setUser({});
      }
    };

    fetchUserData();
  }, [location.pathname]); // ✅ Only triggers when path changes

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/appointment" element={<Appointment />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admin/login" element={<AdminLogin />} />
      </Routes>
      <Footer />
      <ToastContainer position="top-center" autoClose={3000} />
    </>
  );
};

const App = () => {
  return (
    <Router>
      <AppContent />
    </Router>
  );
};

export default App;
