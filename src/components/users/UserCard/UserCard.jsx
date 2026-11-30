import { getInitials, softBadge } from "../../../utils/format";
import { USER_ROLE_LABELS } from "../../../constants/enums";

// Editar y Eliminar solo se muestran si la vista pasa los callbacks (según permisos).
// En el celular los botones son solo íconos (el texto aparece desde md).
// isCurrentUser marca la tarjeta del usuario logueado con "Vos".
const UserCard = ({ user, isCurrentUser, onEdit, onDelete }) => {
  const { name, email, role } = user;

  return (
    <article className="card card-body item-card d-flex flex-row align-items-center justify-content-between gap-3">
      <div className="item-card__info d-flex align-items-center gap-3">
        <div className="item-card__avatar">{getInitials(name)}</div>

        <div className="item-card__info">
          <h3 className="item-card__title">
            {name}
            {isCurrentUser && <span className={`${softBadge("info")} ms-2`}>Vos</span>}
          </h3>

          <div className="item-card__detail d-flex flex-wrap align-items-center gap-2">
            <span>
              <i className="bi bi-envelope me-1" aria-hidden="true" />
              {email}
            </span>

            <span className={softBadge("warning")}>{USER_ROLE_LABELS[role] || role}</span>
          </div>
        </div>
      </div>

      <div className="d-flex gap-2 flex-shrink-0">
        {onEdit && (
          <button className="btn btn-sm btn-primary text-nowrap" type="button" aria-label="Editar" onClick={() => onEdit(user)}>
            <i className="bi bi-pencil" aria-hidden="true" />
            <span className="d-none d-md-inline ms-1">Editar</span>
          </button>
        )}

        {onDelete && (
          <button className="btn btn-sm btn-outline-danger text-nowrap" type="button" aria-label="Eliminar" onClick={() => onDelete(user)}>
            <i className="bi bi-trash" aria-hidden="true" />
            <span className="d-none d-md-inline ms-1">Eliminar</span>
          </button>
        )}
      </div>
    </article>
  );
};

export default UserCard;
