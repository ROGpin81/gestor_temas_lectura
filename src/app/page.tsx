import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="container py-5">
      <h1 className="h2 mb-2">Gestor de Temas de Lectura</h1>
      <p className="text-muted mb-4">
        Marca temas como <strong>interesantes</strong> y navega entre "Todos" e
        "Interesantes".
      </p>

      <Link href="/home" className="btn btn-primary">
        Iniciar
      </Link>
    </div>
  );
}
