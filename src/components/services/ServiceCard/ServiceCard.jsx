import { formatPrice, softBadge } from "../../../utils/format";
import "./ServiceCard.css";

// Editar y Eliminar solo se muestran si la vista pasa los callbacks (el barbero solo ve).
// En el celular los botones son solo íconos. Los servicios inactivos se ven apagados.
const ServiceCard = ({ service, onEdit, onDelete }) => {
  const { name, durationInMinutes, price, isActive } = service;

  return (
    <article
      className={`card card-body item-card d-flex flex-row align-items-center justify-content-between gap-3 ${
        isActive ? "" : "item-card--muted"
      }`}
    >
      <div className="item-card__info d-flex align-items-center gap-3">
        <div className="item-card__avatar">
          <i className="bi bi-scissors" aria-hidden="true" />
        </div>

        <div className="item-card__info">
          <h3 className="item-card__title">{name}</h3>

          <div className="item-card__detail d-flex flex-wrap align-items-center gap-3">
            <span className={softBadge(isActive ? "success" : "danger")}>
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

      <div className="d-flex gap-2 flex-shrink-0">
        {onEdit && (
          <button className="btn btn-sm btn-primary text-nowrap" type="button" aria-label="Editar" onClick={() => onEdit(service)}>
            <i className="bi bi-pencil" aria-hidden="true" />
            <span className="d-none d-md-inline ms-1">Editar</span>
          </button>
        )}

        {onDelete && (
          <button className="btn btn-sm btn-outline-danger text-nowrap" type="button" aria-label="Eliminar" onClick={() => onDelete(service)}>
            <i className="bi bi-trash" aria-hidden="true" />
            <span className="d-none d-md-inline ms-1">Eliminar</span>
          </button>
        )}
      </div>
    </article>
  );
};

export default ServiceCard;
