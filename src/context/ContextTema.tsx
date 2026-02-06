import { createContext } from "react";
import { Tema } from "../models/Tema";

export const ContextTema = createContext({
  temas: [] as Tema[],
  alternarInteresante: (id: number) => {},
});
