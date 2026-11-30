import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import useAppointments from "../../../hooks/useAppointments";
import useClients from "../../../hooks/useClients";
import useServices from "../../../hooks/useServices";
import useUsers from "../../../hooks/useUsers";
import useAuth from "../../../hooks/useAuth";
import { APPOINTMENT_STATUS, APPOINTMENT_STATUS_LABELS, USER_ROLE } from "../../../constants/enums";
import { isSameDay, isToday, formatDayMonth, toDateInputValue } from "../../../utils/dates";
import DataState from "../../common/DataState/DataState";
import Modal from "../../common/Modal/Modal";
import ConfirmModal from "../../common/ConfirmModal/ConfirmModal";
import DayNavigator from "../DayNavigator/DayNavigator";
import AppointmentStats from "../AppointmentStats/AppointmentStats";
import AppointmentList from "../AppointmentList/AppointmentList";
import AppointmentForm from "../AppointmentForm/AppointmentForm";

// Vista de /agenda. Usa los estilos compartidos de index.css, por eso no tiene .css propio.
const AppointmentView = () => {
  const { items: appointments, loading, error, addItem, editItem, removeItem, changeStatus } =
    useAppointments();
  // Se necesitan para mostrar nombres y para los selects del formulario
  const { items: clients, loading: loadingClients, error: errorClients } = useClients();
  const { items: services, loading: loadingServices, error: errorServices } = useServices();
  const { items: users, loading: loadingUsers, error: errorUsers } = useUsers();
  const { isAdminOrAbove } = useAuth();

  // Día que se está mirando (arranca en hoy)
  const [selectedDate, setSelectedDate] = useState(() => new Date());
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [appointmentToEdit, setAppointmentToEdit] = useState(null);
  // El formulario de turno nuevo se abre con ?nuevo=1 en la URL: así lo puede abrir
  // el botón "+" de la barra del celular desde cualquier pantalla (y "atrás" lo cierra)
  const [searchParams, setSearchParams] = useSearchParams();
  const isCreating = searchParams.get("nuevo") === "1";
  const formOpen = isCreating || appointmentToEdit !== null;
  const [appointmentToCancel, setAppointmentToCancel] = useState(null);
  const [appointmentToDelete, setAppointmentToDelete] = useState(null);
  const [actionError, setActionError] = useState("");

  const isLoading = loading || loadingClients || loadingServices || loadingUsers;
  const loadError = error || errorClients || errorServices || errorUsers;

  const getClientName = (id) => clients.find((client) => client.id === id)?.name || "Cliente eliminado";
  const getServiceName = (id) => services.find((service) => service.id === id)?.name || "Servicio eliminado";
  const getBarberName = (id) => users.find((user) => user.id === id)?.name || "Barbero";

  // Admin y SysAdmin eligen el barbero del turno; para un barbero es él mismo
  const barbers = users.filter((user) => user.role === USER_ROLE.BARBER);

  // Estados derivados (se calculan en cada render):
  // - los turnos del día elegido (para el resumen y la lista)
  // - si hay búsqueda, se busca el cliente en TODOS los días ("¿cuándo viene Juan?")
  const dayAppointments = appointments.filter((appointment) =>
    isSameDay(appointment.start, selectedDate)
  );
  const isSearching = search.trim() !== "";
  const dayLabel = isToday(selectedDate) ? "de hoy" : `del ${formatDayMonth(selectedDate)}`;

  const filteredAppointments = (isSearching ? appointments : dayAppointments)
    .filter((appointment) => statusFilter === "all" || appointment.status === statusFilter)
    .filter((appointment) =>
      getClientName(appointment.clientId).toLowerCase().includes(search.trim().toLowerCase())
    )
    .sort((a, b) => new Date(a.start) - new Date(b.start));

  const getEmptyMessage = () => {
    if (isSearching) return "Ningún turno de ese cliente coincide con la búsqueda.";
    if (statusFilter !== "all") return `No hay turnos con ese estado ${dayLabel}.`;
    return `No hay turnos ${dayLabel}.`;
  };

  const openCreateForm = () => {
    setAppointmentToEdit(null);
    setSearchParams({ nuevo: "1" });
  };

  const openEditForm = (appointment) => {
    setAppointmentToEdit(appointment);
  };

  const closeForm = () => {
    setAppointmentToEdit(null);
    setSearchParams({});
  };

  const handleSave = async (values) => {
    if (appointmentToEdit) {
      await editItem(appointmentToEdit.id, values);
    } else {
      await addItem(values);
    }

    closeForm();
  };

  // Completar = cobrar el turno (el monto es totalAmount)
  const handleComplete = async (appointment) => {
    setActionError("");

    try {
      await changeStatus(appointment.id, APPOINTMENT_STATUS.COMPLETED);
    } catch (err) {
      setActionError(err.message);
    }
  };

  const handleCancel = async () => {
    await changeStatus(appointmentToCancel.id, APPOINTMENT_STATUS.CANCELLED);
    setAppointmentToCancel(null);
  };

  const handleDelete = async () => {
    await removeItem(appointmentToDelete.id);
    setAppointmentToDelete(null);
  };

  return (
    <main className="page">
      <div className="page__content">
        {/* El título siempre arriba. Debajo, con espacio (xl): subtítulo a la izquierda y
            día + "Hoy" + "Nuevo turno" a la derecha; más angosto, todo en columna. */}
        <header className="page-header">
          <p className="page-header__label">Turnos</p>
          <h1 className="page-header__title">Agenda</h1>

          <div className="d-flex flex-column flex-xl-row align-items-xl-center justify-content-between gap-3">
            <p className="page-header__description">
              Agendá turnos, seguí su estado y cobrá al completarlos.
            </p>

            <div className="d-flex flex-column flex-sm-row justify-content-between flex-shrink-0 gap-2">
              <DayNavigator date={selectedDate} onChange={setSelectedDate} />

              <button className="btn btn-primary px-4 py-2 text-nowrap" type="button" onClick={openCreateForm} disabled={isLoading}>
                <i className="bi bi-plus-lg me-2" aria-hidden="true" />
                Nuevo turno
              </button>
            </div>
          </div>
        </header>

        <AppointmentStats
          appointments={dayAppointments}
          dayLabel={dayLabel}
          unavailable={isLoading || loadError}
        />

        <section className="card card-body p-3 p-md-4">
          <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3 mb-4">
            <div>
              <p className="panel__label">{isSearching ? "Búsqueda" : "Agenda"}</p>
              <h2 className="panel__title">
                {isSearching ? "Turnos de todos los días" : `Turnos ${dayLabel}`}
              </h2>
            </div>

            <div className="d-flex flex-column flex-sm-row gap-2">
              <select
                className="form-select"
                aria-label="Filtrar por estado"
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
              >
                <option value="all">Todos los estados</option>
                {Object.entries(APPOINTMENT_STATUS_LABELS).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>

              <input
                className="form-control search-input"
                type="search"
                placeholder="Buscar por cliente..."
                aria-label="Buscar por cliente"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>
          </div>

          {actionError && (
            <div className="alert alert-danger" role="alert">
              No se pudo cambiar el estado del turno. {actionError}
            </div>
          )}

          <DataState
            loading={isLoading}
            error={loadError}
            isEmpty={filteredAppointments.length === 0}
            emptyMessage={getEmptyMessage()}
          >
            <AppointmentList
              appointments={filteredAppointments}
              getClientName={getClientName}
              getServiceName={getServiceName}
              getBarberName={getBarberName}
              showDate={isSearching}
              canDelete={isAdminOrAbove}
              onComplete={handleComplete}
              onCancel={setAppointmentToCancel}
              onEdit={openEditForm}
              onDelete={setAppointmentToDelete}
            />
          </DataState>
        </section>
      </div>

      {/* Se espera a que carguen clientes, servicios y barberos para armar los selects */}
      {formOpen && !isLoading && (
        <Modal
          label={appointmentToEdit ? "Editar turno" : "Nuevo turno"}
          title={appointmentToEdit ? "Modificar turno" : "Agendar turno"}
          onClose={closeForm}
        >
          <AppointmentForm
            appointment={appointmentToEdit}
            clients={clients}
            services={services}
            barbers={isAdminOrAbove ? barbers : null}
            defaultDate={toDateInputValue(selectedDate)}
            onSubmit={handleSave}
            onCancel={closeForm}
          />
        </Modal>
      )}

      {appointmentToCancel && (
        <ConfirmModal
          title="Cancelar turno"
          confirmText="Cancelar turno"
          onConfirm={handleCancel}
          onCancel={() => setAppointmentToCancel(null)}
        >
          ¿Cancelar el turno de <strong>{getClientName(appointmentToCancel.clientId)}</strong>? Un
          turno cancelado ya no se puede reactivar.
        </ConfirmModal>
      )}

      {appointmentToDelete && (
        <ConfirmModal
          title="Eliminar turno"
          onConfirm={handleDelete}
          onCancel={() => setAppointmentToDelete(null)}
        >
          ¿Eliminar el turno de <strong>{getClientName(appointmentToDelete.clientId)}</strong>? Se
          borra de la agenda.
        </ConfirmModal>
      )}
    </main>
  );
};

export default AppointmentView;
