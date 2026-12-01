import { useState } from "react";
import { StudentContext } from "./StudentContext";
import { initialEtudiants } from "../data/student";

export function StudentProvider({ children }) {
  const [etudiants, setEtudiants] = useState(initialEtudiants);

  function ajouterEtudiant(nouvelEtudiant) {
    setEtudiants((anciens) => [
      ...anciens,
      { ...nouvelEtudiant, id: Date.now() },
    ]);
  }

  function supprimerEtudiant(id) {
    setEtudiants((anciens) => anciens.filter((e) => e.id !== id));
  }

  function modifierEtudiant(etudiantModifie) {
    setEtudiants((anciens) =>
      anciens.map((e) => (e.id === etudiantModifie.id ? etudiantModifie : e))
    );
  }

  return (
    <StudentContext.Provider
      value={{ etudiants, ajouterEtudiant, supprimerEtudiant, modifierEtudiant }}
    >
      {children}
    </StudentContext.Provider>
  );
}