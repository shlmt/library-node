import { Button } from "primereact/button";
import { InputText } from "primereact/inputtext";

export function Index({ title, addLabel, onAdd, query, onQuery, searchLabel, filters, items, selected, onSelect, emptyText }) {
  return (
    <section className="leaf index">
      <div className="leaf-head">
        <h2>{title}</h2>
        <Button className="primary" onClick={onAdd}><i className="pi pi-plus" aria-hidden="true" /> {addLabel}</Button>
      </div>

      <InputText type="search" value={query} onChange={(e) => onQuery(e.target.value)} placeholder={searchLabel} aria-label={searchLabel} />
      {filters}

      {items.length === 0 ? (
        <p className="empty">{emptyText}</p>
      ) : (
        <ul className="rows">
          {items.map((item) => (
            <li key={item.key}>
              <Button className="row" aria-current={item.key === selected ? "true" : undefined} onClick={() => onSelect(item.key)}>
                {item.mark}
                <span className="row-text">
                  <strong>{item.title}</strong>
                  <span>{item.subtitle}</span>
                </span>
                <span className="row-meta">{item.meta}</span>
              </Button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
