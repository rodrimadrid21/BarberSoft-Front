import { Navigate, Route, Routes } from "react-router-dom";
import Login from "./components/login/Login";
import Dashboard from "./components/dashboard/Dashboard/Dashboard";
import MainLayout from "./components/layout/MainLayout/MainLayout";
import ProtectedRoute from "./components/layout/ProtectedRoute/ProtectedRoute";
import ServiceView from "./components/services/ServiceView/ServiceView";
import ClientView from "./components/clients/ClientView/ClientView";
import UserView from "./components/users/UserView/UserView";
import AppointmentView from "./components/appointments/AppointmentView/AppointmentView";
import SettingsView from "./components/settings/SettingsView/SettingsView";
import ReportsView from "./components/reports/ReportsView/ReportsView";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />

      <Route path="/login" element={<Login />} />

      {/* Todo lo que está adentro de MainLayout necesita sesión */}
      <Route
        element={
          <ProtectedRoute>
            <MainLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/services" element={<ServiceView />} />
        <Route path="/clients" element={<ClientView />} />
        <Route path="/users" element={<UserView />} />
        <Route path="/agenda" element={<AppointmentView />} />
        <Route path="/reports" element={<ReportsView />} />
        <Route path="/configuration" element={<SettingsView />} />
      </Route>
    </Routes>
  );
};

export default App;
