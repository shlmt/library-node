/** The index page of the open volume: search, filters and a selectable list. */
export function Index({ title, addLabel, onAdd, query, onQuery, searchLabel, filters, items, selected, onSelect, emptyText }) {
  return (
    <section className="leaf index">
      <div className="leaf-head">
        <h2>{title}</h2>
        <button className="primary" onClick={onAdd}>{addLabel}</button>
      </div>

      <input type="search" value={query} onChange={(e) => onQuery(e.target.value)} placeholder={searchLabel} aria-label={searchLabel} />
      {filters}

      {items.length === 0 ? (
        <p className="empty">{emptyText}</p>
      ) : (
        <ul className="rows">
          {items.map((item) => (
            <li key={item.key}>
              <button className="row" aria-current={item.key === selected ? "true" : undefined} onClick={() => onSelect(item.key)}>
                {item.mark}
                <span className="row-text">
                  <strong>{item.title}</strong>
                  <span>{item.subtitle}</span>
                </span>
                <span className="row-meta">{item.meta}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
