import { useState, useContext } from "react";
import "./Etudiants.css";
import StudentCard from "../components/StudentCard";
import StudentForm from "../components/StudentForm";
import { StudentContext } from "../context/StudentContext";

function Etudiants() {
  const { etudiants, ajouterEtudiant, supprimerEtudiant, modifierEtudiant } =
    useContext(StudentContext);

  const [recherche, setRecherche] = useState("");
  const [etudiantAModifier, setEtudiantAModifier] = useState(null);
  const [afficherFormulaire, setAfficherFormulaire] = useState(false);

  function handleSupprimer(id) {
    supprimerEtudiant(id);
    if (etudiantAModifier && etudiantAModifier.id === id) {
      setEtudiantAModifier(null);
    }
  }

  function handleModifier(etudiant) {
    setEtudiantAModifier(etudiant);
    setAfficherFormulaire(true);
  }

  function enregistrerModification(etudiantModifie) {
    modifierEtudiant(etudiantModifie);
    setEtudiantAModifier(null);
    setAfficherFormulaire(false);
  }

  const etudiantsFiltres = etudiants.filter((e) =>
    e.filiere.toLowerCase().includes(recherche.toLowerCase())
  );

  return (
    <section className="etudiants">
      <h1>Gestion des étudiants</h1>

      <button
        className="btn-toggle"
        onClick={() => {
          setAfficherFormulaire(!afficherFormulaire);
          setEtudiantAModifier(null);
        }}
      >
        {afficherFormulaire ? "×" : "Ajouter un étudiant"}
      </button>

      <input
        type="text"
        placeholder="Rechercher par filière..."
        value={recherche}
        onChange={(e) => setRecherche(e.target.value)}
      />

      {afficherFormulaire && (
        <StudentForm
          key={etudiantAModifier ? etudiantAModifier.id : "ajout"}
          onAjouterEtudiant={ajouterEtudiant}
          etudiantAModifier={etudiantAModifier}
          onModifierEtudiant={enregistrerModification}
        />
      )}

      <div className="liste-etudiants">
        {etudiantsFiltres.map((etudiant) => (
          <StudentCard
            key={etudiant.id}
            etudiant={etudiant}
            onModifier={handleModifier}
            onSupprimer={handleSupprimer}
          />
        ))}
      </div>
    </section>
  );
}

export default Etudiants;