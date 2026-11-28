import { Navigate, Route, Routes } from "react-router-dom";
import Login from "./components/login/Login";
import Dashboard from "./components/dashboard/Dashboard/Dashboard";
import MainLayout from "./components/layout/MainLayout/MainLayout";
import ServiceView from "./components/services/ServiceView/ServiceView";
import ClientView from "./components/clients/ClientView/ClientView";
import UserView from "./components/users/UserView/UserView";
import AppointmentView from "./components/appointments/AppointmentView/AppointmentView";
import ComingSoon from "./components/comingSoon/ComingSoon";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />

      <Route path="/login" element={<Login />} />

      <Route element={<MainLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/services" element={<ServiceView />} />
        <Route path="/clients" element={<ClientView />} />
        <Route path="/users" element={<UserView />} />
        <Route path="/agenda" element={<AppointmentView />} />
        <Route path="/reports" element={<ComingSoon />} />
        <Route path="/configuration" element={<ComingSoon />} />
      </Route>
    </Routes>
  );
};

export default App;
