import { Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Employee from "./pages/Employee";
import Salary from "./pages/Salary";
import Department from "./pages/Departement";
import AddEmployee from "./components/AddEmployee";
import AddDepartment from "./components/AddDepartment";
import AddSalary from "./components/AddSalary";
import UpdateEmployee from "./components/UpdateEmployee";
import UpdateDepartment from "./components/UpdateDepartment";
import UpdateSalary from "./components/UpdateSalary";
// Pages where the Navbar should NOT appear
const NO_NAVBAR_ROUTES = ["/", "/login", "/register"];

export default function App() {
  const location = useLocation();
  const showNavbar = !NO_NAVBAR_ROUTES.includes(location.pathname);

  return (
    <>
      {showNavbar && <Navbar />}

      <Routes>
        {/* Public routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected routes — login required */}
        <Route path="/dashboard" element={
          <ProtectedRoute><Dashboard /></ProtectedRoute>
        } />
        <Route path="/department" element={
          <ProtectedRoute><Department /></ProtectedRoute>
        } />
        <Route path="/employee" element={
          <ProtectedRoute><Employee /></ProtectedRoute>
        } />
        <Route path="/salary" element={
          <ProtectedRoute><Salary /></ProtectedRoute>
        } />
        <Route path="/add-employee" element={
          <ProtectedRoute><AddEmployee /></ProtectedRoute>
        } />
        <Route path="/add-department" element={
          <ProtectedRoute><AddDepartment /></ProtectedRoute>
        } />
        <Route path="/add-salary" element={
          <ProtectedRoute><AddSalary /></ProtectedRoute>
        } />

        <Route
  path="/update-employee/:id"
  element={<ProtectedRoute><UpdateEmployee /></ProtectedRoute>}
/>
        <Route
          path="/update-department/:id"
          element={<ProtectedRoute><UpdateDepartment /></ProtectedRoute>}
        />
        <Route
          path="/update-salary/:id"
          element={<ProtectedRoute><UpdateSalary /></ProtectedRoute>}
        />
      </Routes>
    </>
  );
}