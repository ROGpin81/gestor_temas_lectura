'use client'

import Link from "next/link";
import ListaTodosTemas from "../../../components/ListaTodosTemas";

export default function HomePage() {
  return (
    <div>
      <h1 className="h3 mb-3">Todos los temas</h1>

      <div className="d-flex justify-content-end mb-3">
        <Link href="/interesantes" className="btn btn-primary">
          Ver solo interesantes
        </Link>
      </div>

      <ListaTodosTemas />
    </div>
  );
}
