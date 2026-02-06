'use client'

import Link from "next/link";

export default function NavBarLecturas() {
  return (
    <nav className="navbar navbar-expand-lg bg-dark navbar-dark px-3">
      <Link className="navbar-brand" href="/home">
        Gestor de Lecturas
      </Link>

      <div className="navbar-nav">
        <Link className="nav-link" href="/home">
          Todos
        </Link>
        <Link className="nav-link" href="/interesantes">
          Interesantes
        </Link>
      </div>
    </nav>
  );
}
