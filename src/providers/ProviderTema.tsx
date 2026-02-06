'use client'

import { useContext, useEffect, useState } from "react";
import { ContextTema } from "../context/ContextTema";
import { Plantilla } from "../models/Plantilla";
import { Tema } from "../models/Tema";

export default function ProviderTema({ children }: Plantilla) {
  const [temas, setTemas] = useState<Tema[]>([]);

  function alternarInteresante(id: number) {
    setTemas((prev) =>
      prev.map((t) => (t.id === id ? { ...t, interesante: !t.interesante } : t))
    );
  }

  useEffect(() => {
    const titulos = [
      "El Señor de los Anillos",
      "Harry Potter",
      "Don Quijote de la Mancha",
      "El Principito",
      "Cien años de soledad",
      "1984",
      "Rebelión en la granja",
      "Crónica de una muerte anunciada",
      "La Odisea",
      "La Ilíada",
      "La Metamorfosis",
      "El nombre de la rosa",
      "El Código Da Vinci",
      "Orgullo y prejuicio",
      "Matar a un ruiseñor",
      "Los Juegos del Hambre",
      "El Alquimista",
      "Drácula",
      "Frankenstein",
      "Los Miserables",
    ];

    const lista: Tema[] = titulos.map((titulo, i) => ({
      id: i + 1,
      titulo,
      interesante: false,
    }));

    setTemas(lista);
  }, []);

  return (
    <ContextTema.Provider value={{ temas, alternarInteresante }}>
      {children}
    </ContextTema.Provider>
  );
}

export function useTema() {
  return useContext(ContextTema);
}
