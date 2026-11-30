import { useState } from "react";
import useAppointments from "../../../hooks/useAppointments";
import useClients from "../../../hooks/useClients";
import useServices from "../../../hooks/useServices";
import useUsers from "../../../hooks/useUsers";
import useAuth from "../../../hooks/useAuth";
import { APPOINTMENT_STATUS, USER_ROLE } from "../../../constants/enums";
import {
  addDays,
  startOfWeek,
  startOfMonth,
  endOfMonth,
  getDaysBetween,
  isSameDay,
  isToday,
  toDateInputValue,
  fromDateInputValue,
  formatDayMonth,
} from "../../../utils/dates";
import { formatPrice } from "../../../utils/format";
import DataState from "../../common/DataState/DataState";
import PeriodSelector from "../PeriodSelector/PeriodSelector";
import IncomeChart from "../IncomeChart/IncomeChart";
import RankingList from "../RankingList/RankingList";

// Desde y hasta (a la medianoche) según el período elegido
const getPeriodRange = (period, customFrom, customTo) => {
  const today = new Date();

  if (period === "week") return { from: startOfWeek(today), to: addDays(startOfWeek(today), 6) };
  if (period === "month") return { from: startOfMonth(today), to: endOfMonth(today) };
  if (period === "lastMonth") {
    const lastMonth = new Date(today.getFullYear(), today.getMonth() - 1, 1);
    return { from: startOfMonth(lastMonth), to: endOfMonth(lastMonth) };
  }
  return { from: fromDateInputValue(customFrom), to: fromDateInputValue(customTo) };
};

// Con más de 14 días el gráfico agrupa por semana
const MAX_DAILY_BARS = 14;

// Junta los días consecutivos de una misma semana (lunes a domingo) en una barra.
// La primera y la última semana pueden quedar cortadas por el período elegido.
const groupByWeek = (days) =>
  days.reduce((weeks, day) => {
    const lastWeek = weeks[weeks.length - 1];

    if (lastWeek && isSameDay(startOfWeek(lastWeek.from), startOfWeek(day.date))) {
      lastWeek.to = day.date;
      lastWeek.total += day.total;
    } else {
      weeks.push({ from: day.date, to: day.date, total: day.total });
    }

    return weeks;
  }, []);

// Vista de /reports. Todo se calcula en el front a partir de los turnos (estado derivado):
// la API ya le devuelve al barbero solo sus turnos, así que ve solo sus números.
const ReportsView = () => {
  const { items: appointments, loading, error } = useAppointments();
  const { items: clients, loading: loadingClients, error: errorClients } = useClients();
  const { items: services, loading: loadingServices, error: errorServices } = useServices();
  const { items: users, loading: loadingUsers, error: errorUsers } = useUsers();
  const { isAdminOrAbove } = useAuth();

  const today = new Date();
  const [period, setPeriod] = useState("week");
  const [customFrom, setCustomFrom] = useState(toDateInputValue(startOfMonth(today)));
  const [customTo, setCustomTo] = useState(toDateInputValue(today));

  const isLoading = loading || loadingClients || loadingServices || loadingUsers;
  const loadError = error || errorClients || errorServices || errorUsers;

  // ----- Turnos del período -----
  const { from, to } = getPeriodRange(period, customFrom, customTo);
  const periodAppointments = appointments.filter((appointment) => {
    const start = new Date(appointment.start);
    return start >= from && start < addDays(to, 1);
  });
  const completed = periodAppointments.filter((item) => item.status === APPOINTMENT_STATUS.COMPLETED);
  const cancelled = periodAppointments.filter((item) => item.status === APPOINTMENT_STATUS.CANCELLED);

  const sumAmounts = (list) => list.reduce((total, item) => total + item.totalAmount, 0);
  const totalEarned = sumAmounts(completed);
  const averageTicket = completed.length > 0 ? totalEarned / completed.length : 0;
  const cancelRate = periodAppointments.length > 0 ? (cancelled.length / periodAppointments.length) * 100 : 0;

  const stats = [
    { label: "Cobrado", value: formatPrice(totalEarned) },
    { label: "Turnos completados", value: completed.length },
    { label: "Ticket promedio", value: formatPrice(Math.round(averageTicket)) },
    { label: "Cancelaciones", value: `${Math.round(cancelRate)}%` },
  ];

  // ----- Cobrado por día (o por semana si el período es largo) -----
  const days = getDaysBetween(from, to).map((date) => ({
    date,
    total: sumAmounts(completed.filter((item) => isSameDay(item.start, date))),
  }));
  const showWeeks = days.length > MAX_DAILY_BARS;

  const bars = showWeeks
    ? groupByWeek(days).map((week) => ({
        key: week.from.toDateString(),
        label: formatDayMonth(week.from),
        sublabel: formatDayMonth(week.to),
        total: week.total,
        isCurrent: new Date() >= week.from && new Date() < addDays(week.to, 1),
        from: week.from,
        to: week.to,
      }))
    : days.map((day) => ({
        key: day.date.toDateString(),
        label: formatDayMonth(day.date),
        total: day.total,
        isCurrent: isToday(day.date),
      }));

  // ----- Rankings (de mayor a menor) -----
  const serviceRanking = services
    .map((service) => {
      const done = completed.filter((item) => item.serviceId === service.id);
      return {
        id: service.id,
        label: service.name,
        value: formatPrice(sumAmounts(done)),
        detail: `${done.length} ${done.length === 1 ? "turno" : "turnos"}`,
        amount: sumAmounts(done),
      };
    })
    .filter((item) => item.amount > 0)
    .sort((a, b) => b.amount - a.amount);

  const barberRanking = users
    .filter((user) => user.role === USER_ROLE.BARBER)
    .map((barber) => {
      const done = completed.filter((item) => item.userId === barber.id);
      return {
        id: barber.id,
        label: barber.name,
        value: formatPrice(sumAmounts(done)),
        detail: `${done.length} ${done.length === 1 ? "turno completado" : "turnos completados"}`,
        amount: sumAmounts(done),
      };
    })
    .filter((item) => item.amount > 0)
    .sort((a, b) => b.amount - a.amount);

  // Clientes que más vinieron (turnos no cancelados)
  const clientRanking = clients
    .map((client) => {
      const visits = periodAppointments.filter(
        (item) => item.clientId === client.id && item.status !== APPOINTMENT_STATUS.CANCELLED
      ).length;
      return {
        id: client.id,
        label: client.name,
        value: `${visits} ${visits === 1 ? "turno" : "turnos"}`,
        amount: visits,
      };
    })
    .filter((item) => item.amount > 0)
    .sort((a, b) => b.amount - a.amount)
    .slice(0, 5);

  const handleCustomChange = (newFrom, newTo) => {
    setCustomFrom(newFrom);
    setCustomTo(newTo);
  };

  // Al pasar a "Elegir fechas" se arranca con el período que se estaba mirando
  const handlePeriodChange = (newPeriod) => {
    if (newPeriod === "custom") {
      handleCustomChange(toDateInputValue(from), toDateInputValue(to));
    }
    setPeriod(newPeriod);
  };

  // Tocar una semana del gráfico la elige como rango propio (y se ve por día)
  const handleWeekClick = (week) => {
    handleCustomChange(toDateInputValue(week.from), toDateInputValue(week.to));
    setPeriod("custom");
  };

  return (
    <main className="page">
      <div className="page__content">
        <header className="page-header">
          <p className="page-header__label">Operativa</p>
          <h1 className="page-header__title">Reportes</h1>

          <div className="d-flex flex-column flex-xl-row align-items-xl-center justify-content-between gap-3">
            <p className="page-header__description">
              Del {formatDayMonth(from)} al {formatDayMonth(to)}: lo cobrado, los servicios y los
              clientes del período.
            </p>

            <PeriodSelector
              period={period}
              customFrom={customFrom}
              customTo={customTo}
              onPeriodChange={handlePeriodChange}
              onCustomChange={handleCustomChange}
            />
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

          <section className="card card-body p-3 p-md-4 mb-4">
            <div className="d-flex flex-wrap justify-content-between align-items-baseline gap-2 mb-3">
              <div>
                <p className="panel__label">Ingresos</p>
                <h2 className="panel__title">{showWeeks ? "Cobrado por semana" : "Cobrado por día"}</h2>
              </div>
              {showWeeks && <span className="text-body-secondary small">Tocá una semana para verla por día</span>}
            </div>
            <IncomeChart bars={bars} onBarClick={showWeeks ? handleWeekClick : null} />
          </section>

          <div className="row g-4">
            <div className={isAdminOrAbove ? "col-md-6 col-xl-4" : "col-md-6"}>
              <section className="card card-body p-3 p-md-4 h-100">
                <p className="panel__label">Ranking</p>
                <h2 className="panel__title mb-3">Servicios</h2>
                <RankingList items={serviceRanking} emptyMessage="No hay servicios cobrados en el período." />
              </section>
            </div>

            {isAdminOrAbove && (
              <div className="col-md-6 col-xl-4">
                <section className="card card-body p-3 p-md-4 h-100">
                  <p className="panel__label">Ranking</p>
                  <h2 className="panel__title mb-3">Barberos</h2>
                  <RankingList items={barberRanking} emptyMessage="Ningún barbero cobró turnos en el período." />
                </section>
              </div>
            )}

            <div className={isAdminOrAbove ? "col-md-6 col-xl-4" : "col-md-6"}>
              <section className="card card-body p-3 p-md-4 h-100">
                <p className="panel__label">Ranking</p>
                <h2 className="panel__title mb-3">Clientes frecuentes</h2>
                <RankingList items={clientRanking} emptyMessage="No hay turnos de clientes en el período." />
              </section>
            </div>
          </div>
        </DataState>
      </div>
    </main>
  );
};

export default ReportsView;
