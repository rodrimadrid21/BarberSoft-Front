import { Navigate, Route, Routes } from "react-router-dom";
import Login from "./components/login/Login";
import Dashboard from "./components/dashboard/Dashboard/Dashboard";
import MainLayout from "./components/layout/MainLayout/MainLayout";
import Services from "./components/services/Service/Service";
import ClientView from "./components/clients/ClientView/ClientView";
import User from "./components/users/User/User";
import ComingSoon from "./components/comingSoon/ComingSoon";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />

      <Route path="/login" element={<Login />} />

      <Route element={<MainLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/services" element={<Services />} />
        <Route path="/clients" element={<ClientView />} />
        <Route path="/users" element={<User />} />
        <Route path="/agenda" element={<ComingSoon />} />
        <Route path="/billing" element={<ComingSoon />} />
        <Route path="/reports" element={<ComingSoon />} />
        <Route path="/configuration" element={<ComingSoon />} />
      </Route>
    </Routes>
  );
};

export default App;
