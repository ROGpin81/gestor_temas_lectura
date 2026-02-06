'use client'

import Link from "next/link";
import ListaTemasInteresantes from "../../../components/ListaTemasInteresantes";

export default function InteresantesPage() {
  return (
    <div>
      <h1 className="h3 mb-3">Temas interesantes</h1>

      <div className="d-flex justify-content-end mb-3">
        <Link href="/home" className="btn btn-outline-primary">
          Volver a todos
        </Link>
      </div>

      <ListaTemasInteresantes />
    </div>
  );
}
