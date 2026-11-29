import { formatPrice } from "../../../utils/format";
import "./ServiceCard.css";

// Editar y Eliminar solo se muestran si la vista pasa los callbacks (el barbero solo ve)
const ServiceCard = ({ service, onEdit, onDelete }) => {
  const { name, durationInMinutes, price, isActive } = service;

  return (
    <article className="item-card d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
      <div className="d-flex align-items-center gap-3">
        <div className="item-card__avatar">
          <i className="bi bi-scissors" aria-hidden="true" />
        </div>

        <div>
          <h3 className="item-card__title">{name}</h3>

          <div className="item-card__detail d-flex flex-wrap align-items-center gap-3">
            <span
              className={`badge rounded-pill ${
                isActive ? "service-card__status--active" : "service-card__status--inactive"
              }`}
            >
              {isActive ? "Activo" : "Inactivo"}
            </span>

            <span>
              <i className="bi bi-clock me-1" aria-hidden="true" />
              {durationInMinutes} min
            </span>

            <span className="service-card__price">{formatPrice(price)}</span>
          </div>
        </div>
      </div>

      <div className="d-flex gap-2">
        {onEdit && (
          <button className="btn btn-sm btn-primary flex-fill" type="button" onClick={() => onEdit(service)}>
            Editar
          </button>
        )}

        {onDelete && (
          <button className="btn btn-sm btn-outline-danger flex-fill" type="button" onClick={() => onDelete(service)}>
            Eliminar
          </button>
        )}
      </div>
    </article>
  );
};

export default ServiceCard;
