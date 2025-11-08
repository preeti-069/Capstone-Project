import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import Goals from "./pages/GoalSetting";
import Notifications from "./components/Notifications";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import PrivateRoute from "./components/PrivateRoute";

const App = () => {
  return (
    <Routes>
  <Route element={<Layout />}>
    <Route path="/" element={<Home />} />
    <Route path="/signup" element={<Signup />} />
    <Route path="/login" element={<Login />} />
    
    <Route path="/profile" element={
      <PrivateRoute><Profile /></PrivateRoute>
    } />
    <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
    <Route path="/goals" element={
      <PrivateRoute><Goals /></PrivateRoute>
    } />
    <Route path="/notifications" element={
      <PrivateRoute><Notifications /></PrivateRoute>
    } />
  </Route>
</Routes>

  );
};

export default App;