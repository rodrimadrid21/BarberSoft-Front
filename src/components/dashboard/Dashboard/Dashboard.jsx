import { useNavigate } from "react-router-dom";
import "./Dashboard.css";
import dashboardImage from "../../../assets/ImgBarberSoft1.png";

import useAppointments from "../../../hooks/useAppointments";
import useClients from "../../../hooks/useClients";
import useServices from "../../../hooks/useServices";
import { APPOINTMENT_STATUS } from "../../../constants/enums";
import { isToday, formatTime } from "../../../utils/dates";

import DataState from "../../common/DataState/DataState";
import SummaryCard from "../SummaryCard/SummaryCard";
import AgendaItem from "../AgendaItem/AgendaItem";
import NextAppointment from "../NextAppointment/NextAppointment";
import WeeklyBilling from "../WeeklyBilling/WeeklyBilling";

const Dashboard = () => {
  const navigate = useNavigate();

  const { items: appointments, loading, error } = useAppointments();
  const { items: clients, loading: loadingClients, error: errorClients } = useClients();
  const { items: services, loading: loadingServices, error: errorServices } = useServices();

  const isLoading = loading || loadingClients || loadingServices;
  const loadError = error || errorClients || errorServices;

  const getClientName = (id) => clients.find((client) => client.id === id)?.name || "Cliente eliminado";
  const getServiceName = (id) => services.find((service) => service.id === id)?.name || "Servicio eliminado";

  // Datos calculados (estado derivado)
  const activeServices = services.filter((service) => service.isActive).length;

  const todayAppointments = appointments
    .filter((item) => isToday(item.start) && item.status !== APPOINTMENT_STATUS.CANCELLED)
    .sort((a, b) => new Date(a.start) - new Date(b.start));

  const completedToday = todayAppointments.filter(
    (item) => item.status === APPOINTMENT_STATUS.COMPLETED
  ).length;

  // El primer turno agendado a partir de ahora
  const nextAppointment = appointments
    .filter((item) => item.status === APPOINTMENT_STATUS.SCHEDULED && new Date(item.start) > new Date())
    .sort((a, b) => new Date(a.start) - new Date(b.start))[0];

  const showValue = (value) => (isLoading || loadError ? "—" : value);

  return (
    <main className="dashboard-page">
      <section className="dashboard-hero">
        <img className="dashboard-hero-image" src={dashboardImage} alt="" />

        <div className="dashboard-hero-content">
          <h1>
            Bienvenido a
            <span> BarberSoft</span>
          </h1>
          <p className="dashboard-hero-description">
            {isLoading && "Cargando el resumen de la barbería..."}
            {!isLoading && loadError && "No se pudo cargar el resumen de la barbería."}
            {!isLoading && !loadError && (
              <>
                Hoy tenés {todayAppointments.length} turnos,
                <br />
                {clients.length} clientes registrados y {activeServices} servicios activos.
              </>
            )}
          </p>
          <button className="btn btn-primary" type="button" onClick={() => navigate("/agenda")}>
            Ver agenda completa
          </button>
        </div>
      </section>

      <section className="card dashboard-summary">
        <SummaryCard title="Turnos de hoy" value={showValue(todayAppointments.length)} detail="Sin contar cancelados" />
        <SummaryCard title="Completados hoy" value={showValue(completedToday)} detail="Ya atendidos" />
        <SummaryCard title="Clientes" value={showValue(clients.length)} detail="Registrados" />
        <SummaryCard title="Servicios" value={showValue(activeServices)} detail="Activos" />
      </section>

      <section className="dashboard-content">
        <article className="card card-body dashboard-panel agenda-panel">
          <div className="d-flex justify-content-between align-items-center mb-2 panel-header">
            <h2>Agenda de hoy</h2>

            <button className="btn agenda-link" type="button" onClick={() => navigate("/agenda")}>
              Ver toda la agenda →
            </button>
          </div>

          <div className="agenda-panel__list">
            <DataState
              loading={isLoading}
              error={loadError}
              isEmpty={todayAppointments.length === 0}
              emptyMessage="No hay turnos para hoy."
            >
              {todayAppointments.map((appointment) => (
                <AgendaItem
                  key={appointment.id}
                  time={formatTime(appointment.start)}
                  endTime={formatTime(appointment.end)}
                  clientName={getClientName(appointment.clientId)}
                  serviceName={getServiceName(appointment.serviceId)}
                  status={appointment.status}
                />
              ))}
            </DataState>
          </div>
        </article>

        <div className="dashboard-side-column">
          <NextAppointment
            appointment={nextAppointment}
            clientName={nextAppointment && getClientName(nextAppointment.clientId)}
            serviceName={nextAppointment && getServiceName(nextAppointment.serviceId)}
          />

          <WeeklyBilling appointments={appointments} />
        </div>
      </section>
    </main>
  );
};

export default Dashboard;
