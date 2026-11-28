import { useState } from "react";
import useAppointments from "../../../hooks/useAppointments";
import useClients from "../../../hooks/useClients";
import useServices from "../../../hooks/useServices";
import { APPOINTMENT_STATUS, APPOINTMENT_STATUS_LABELS } from "../../../constants/enums";
import DataState from "../../common/DataState/DataState";
import Modal from "../../common/Modal/Modal";
import ConfirmModal from "../../common/ConfirmModal/ConfirmModal";
import AppointmentStats from "../AppointmentStats/AppointmentStats";
import AppointmentList from "../AppointmentList/AppointmentList";
import AppointmentForm from "../AppointmentForm/AppointmentForm";

// Vista de /agenda. Usa los estilos compartidos de index.css, por eso no tiene .css propio.
const AppointmentView = () => {
  const { items: appointments, loading, error, addItem, editItem, removeItem } = useAppointments();
  // Se necesitan para mostrar nombres y para los selects del formulario
  const { items: clients, loading: loadingClients, error: errorClients } = useClients();
  const { items: services, loading: loadingServices, error: errorServices } = useServices();

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [formOpen, setFormOpen] = useState(false);
  const [appointmentToEdit, setAppointmentToEdit] = useState(null);
  const [appointmentToCancel, setAppointmentToCancel] = useState(null);
  const [appointmentToDelete, setAppointmentToDelete] = useState(null);
  const [actionError, setActionError] = useState("");

  const isLoading = loading || loadingClients || loadingServices;
  const loadError = error || errorClients || errorServices;

  const getClientName = (id) => clients.find((client) => client.id === id)?.name || "Cliente eliminado";
  const getServiceName = (id) => services.find((service) => service.id === id)?.name || "Servicio eliminado";

  // Estados derivados: filtro por estado y cliente, ordenados por fecha
  const filteredAppointments = appointments
    .filter((appointment) => statusFilter === "all" || appointment.status === Number(statusFilter))
    .filter((appointment) =>
      getClientName(appointment.clientId).toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => new Date(a.start) - new Date(b.start));

  const openCreateForm = () => {
    setAppointmentToEdit(null);
    setFormOpen(true);
  };

  const openEditForm = (appointment) => {
    setAppointmentToEdit(appointment);
    setFormOpen(true);
  };

  const closeForm = () => {
    setFormOpen(false);
    setAppointmentToEdit(null);
  };

  const handleSave = async (values) => {
    if (appointmentToEdit) {
      await editItem(appointmentToEdit.id, values);
    } else {
      await addItem(values);
    }

    closeForm();
  };

  // Iniciar / Completar: se manda el turno completo con el nuevo estado
  const handleChangeStatus = async (appointment, status) => {
    setActionError("");

    try {
      await editItem(appointment.id, { ...appointment, status });
    } catch (err) {
      setActionError(err.message);
    }
  };

  const handleCancel = async () => {
    await editItem(appointmentToCancel.id, {
      ...appointmentToCancel,
      status: APPOINTMENT_STATUS.CANCELLED,
    });
    setAppointmentToCancel(null);
  };

  const handleDelete = async () => {
    await removeItem(appointmentToDelete.id);
    setAppointmentToDelete(null);
  };

  return (
    <main className="page">
      <div className="page__content">
        <header className="page-header d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
          <div>
            <p className="page-header__label">Turnos</p>
            <h1 className="page-header__title">Agenda</h1>
            <p className="page-header__description">
              Agendá turnos, seguí su estado y registrá lo cobrado.
            </p>
          </div>

          <button className="btn btn-primary px-4 py-2" type="button" onClick={openCreateForm} disabled={isLoading}>
            <i className="bi bi-plus-lg me-2" aria-hidden="true" />
            Nuevo turno
          </button>
        </header>

        <AppointmentStats appointments={appointments} unavailable={isLoading || loadError} />

        <section className="panel">
          <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3 mb-4">
            <div>
              <p className="panel__label">Agenda</p>
              <h2 className="panel__title">Todos los turnos</h2>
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
            emptyMessage={
              search || statusFilter !== "all"
                ? "Ningún turno coincide con los filtros."
                : "Todavía no hay turnos agendados."
            }
          >
            <AppointmentList
              appointments={filteredAppointments}
              getClientName={getClientName}
              getServiceName={getServiceName}
              onChangeStatus={handleChangeStatus}
              onCancel={setAppointmentToCancel}
              onEdit={openEditForm}
              onDelete={setAppointmentToDelete}
            />
          </DataState>
        </section>
      </div>

      {formOpen && (
        <Modal
          label={appointmentToEdit ? "Editar turno" : "Nuevo turno"}
          title={appointmentToEdit ? "Modificar turno" : "Agendar turno"}
          onClose={closeForm}
        >
          <AppointmentForm
            appointment={appointmentToEdit}
            clients={clients}
            services={services}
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
          borra del historial y deja de contar en lo cobrado.
        </ConfirmModal>
      )}
    </main>
  );
};

export default AppointmentView;
