import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

import useAppointments from "../../../hooks/useAppointments";
import useClients from "../../../hooks/useClients";
import useServices from "../../../hooks/useServices";
import useAuth from "../../../hooks/useAuth";
import { APPOINTMENT_STATUS } from "../../../constants/enums";
import { isToday, formatTime, formatLongDate } from "../../../utils/dates";
import { formatPrice } from "../../../utils/format";

import DataState from "../../common/DataState/DataState";
import AgendaItem from "../AgendaItem/AgendaItem";
import NextAppointment from "../NextAppointment/NextAppointment";
import WeeklyBilling from "../WeeklyBilling/WeeklyBilling";

// Pantalla de inicio: lo que pasa hoy. La API ya le devuelve al barbero solo sus turnos.
const Dashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const { items: appointments, loading, error, changeStatus } = useAppointments();
  const { items: clients, loading: loadingClients, error: errorClients } = useClients();
  const { items: services, loading: loadingServices, error: errorServices } = useServices();
  const [actionError, setActionError] = useState("");

  const isLoading = loading || loadingClients || loadingServices;
  const loadError = error || errorClients || errorServices;

  const getClientName = (id) => clients.find((client) => client.id === id)?.name || "Cliente eliminado";
  const getServiceName = (id) => services.find((service) => service.id === id)?.name || "Servicio eliminado";

  // ----- Datos calculados (estado derivado) -----
  const now = new Date();
  const isHappeningNow = (item) =>
    item.status === APPOINTMENT_STATUS.IN_PROGRESS ||
    (item.status === APPOINTMENT_STATUS.SCHEDULED && new Date(item.start) <= now && now < new Date(item.end));

  const todayAppointments = appointments
    .filter((item) => isToday(item.start) && item.status !== APPOINTMENT_STATUS.CANCELLED)
    .sort((a, b) => new Date(a.start) - new Date(b.start));

  const completedToday = todayAppointments.filter((item) => item.status === APPOINTMENT_STATUS.COMPLETED);
  const earnedToday = completedToday.reduce((total, item) => total + item.totalAmount, 0);

  // "Ahora mismo": el turno en curso o, si no hay, el próximo agendado
  const currentAppointment = appointments.find(isHappeningNow);
  const nextAppointment = appointments
    .filter((item) => item.status === APPOINTMENT_STATUS.SCHEDULED && new Date(item.start) > now)
    .sort((a, b) => new Date(a.start) - new Date(b.start))[0];
  const highlighted = currentAppointment || nextAppointment;

  const stats = [
    { label: "Turnos de hoy", value: todayAppointments.length },
    { label: "En curso ahora", value: appointments.filter(isHappeningNow).length },
    { label: "Completados hoy", value: completedToday.length },
    { label: "Cobrado hoy", value: formatPrice(earnedToday) },
  ];

  // Completar = cobrar el turno
  const handleComplete = async (appointment) => {
    setActionError("");

    try {
      await changeStatus(appointment.id, APPOINTMENT_STATUS.COMPLETED);
    } catch (err) {
      setActionError(err.message);
    }
  };

  const firstName = user.name.split(" ")[0];

  return (
    <main className="page">
      <div className="page__content">
        <header className="page-header">
          <p className="page-header__label">Inicio</p>
          <h1 className="page-header__title">Hola, {firstName}</h1>

          <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
            <p className="page-header__description">{formatLongDate(now)}</p>

            <button
              className="btn btn-primary px-4 py-2"
              type="button"
              onClick={() => navigate("/agenda?nuevo=1")}
            >
              <i className="bi bi-plus-lg me-2" aria-hidden="true" />
              Nuevo turno
            </button>
          </div>
        </header>

        <DataState loading={isLoading} error={loadError} isEmpty={false}>
          <div className="row g-3 mb-4">
            {stats.map((stat) => (
              <div className="col-6 col-lg-3" key={stat.label}>
                <article className="card card-body h-100 p-4">
                  <p className="stat-card__label">{stat.label}</p>
                  <h2 className="stat-card__value">{stat.value}</h2>
                </article>
              </div>
            ))}
          </div>

          <div className="dashboard-content">
            <section className="card card-body p-3 p-md-4">
              <div className="d-flex justify-content-between align-items-start gap-3 mb-2">
                <div>
                  <p className="panel__label">Hoy</p>
                  <h2 className="panel__title">Agenda de hoy</h2>
                </div>

                <button className="btn dashboard-agenda__link" type="button" onClick={() => navigate("/agenda")}>
                  Ver agenda →
                </button>
              </div>

              {todayAppointments.length === 0 ? (
                <p className="text-body-secondary mb-0 py-3">No hay turnos para hoy.</p>
              ) : (
                <div className="dashboard-agenda__list">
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
                </div>
              )}
            </section>

            <div className="dashboard-side-column">
              <NextAppointment
                appointment={highlighted}
                isNow={Boolean(currentAppointment)}
                clientName={highlighted && getClientName(highlighted.clientId)}
                serviceName={highlighted && getServiceName(highlighted.serviceId)}
                actionError={actionError}
                onComplete={handleComplete}
              />

              <WeeklyBilling appointments={appointments} />
            </div>
          </div>
        </DataState>
      </div>
    </main>
  );
};

export default Dashboard;
