'use client'

import { useTema } from "../providers/ProviderTema";

export default function ListaTemasInteresantes() {
  const { temas, alternarInteresante } = useTema();
  const interesantes = temas.filter((t) => t.interesante);

  if (interesantes.length === 0) {
    return (
      <div className="alert alert-info">
        Aún no has marcado temas como interesantes.
      </div>
    );
  }

  return (
    <div className="list-group">
      {interesantes.map((t) => (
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
            className="btn btn-sm btn-outline-danger"
            onClick={() => alternarInteresante(t.id)}
          >
            Quitar
          </button>
        </div>
      ))}
    </div>
  );
}
