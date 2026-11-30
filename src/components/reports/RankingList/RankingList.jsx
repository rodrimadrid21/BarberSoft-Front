import "./RankingList.css";

// Ranking con barra de progreso (servicios, barberos, clientes).
// items: [{ id, label, detail, value, amount }]. "amount" es lo que se compara para el largo
// de la barra; "value" es el texto que se muestra a la derecha.
const RankingList = ({ items, emptyMessage }) => {
  if (items.length === 0) {
    return <p className="ranking-list__empty mb-0">{emptyMessage}</p>;
  }

  const maxAmount = Math.max(...items.map((item) => item.amount));

  return (
    <ol className="ranking-list">
      {items.map((item, index) => (
        <li className="ranking-list__item" key={item.id}>
          <div className="d-flex justify-content-between align-items-baseline gap-2">
            <span className="ranking-list__label">
              <span className="ranking-list__position">{index + 1}</span>
              {item.label}
            </span>
            <span className="ranking-list__value">{item.value}</span>
          </div>

          <div className="ranking-list__track">
            <div className="ranking-list__bar" style={{ width: `${(item.amount / maxAmount) * 100}%` }} />
          </div>

          {item.detail && <span className="ranking-list__detail">{item.detail}</span>}
        </li>
      ))}
    </ol>
  );
};

export default RankingList;
