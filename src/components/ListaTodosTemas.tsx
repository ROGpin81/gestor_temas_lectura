'use client'

import { useTema } from "../providers/ProviderTema";

export default function ListaTodosTemas() {
  const { temas, alternarInteresante } = useTema();

  return (
    <div className="list-group">
      {temas.map((t) => (
        <div
          key={t.id}
          className="list-group-item d-flex justify-content-between align-items-center"
        >
          <div>
            <div className="fw-semibold">{t.titulo}</div>
            <small className="text-muted">ID: {t.id}</small>
          </div>

          <button
            type="button"
            className={`btn btn-sm ${
              t.interesante ? "btn-success" : "btn-outline-secondary"
            }`}
            onClick={() => alternarInteresante(t.id)}
          >
            {t.interesante ? "Interesante ✓" : "Marcar interesante"}
          </button>
        </div>
      ))}
    </div>
  );
}
