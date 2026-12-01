import { useContext } from "react";
import { useParams, Link } from "react-router-dom";
import { StudentContext } from "../context/StudentContext";
import "./detailEtudiant.css";

function DetailEtudiant() {
  const { id } = useParams();
  const { etudiants } = useContext(StudentContext);

  const etudiant = etudiants.find((e) => e.id === Number(id));

  if (!etudiant) {
    return (
      <div className="detail-page">
        <div className="detail-container">
          <div className="detail-card detail-empty">
            <h2>Étudiant introuvable</h2>
            <Link className="detail-back" to="/etudiants">
              ← Retour à la liste
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const { prenom, nom, email, telephone, filiere, anneeEtude, groupe, ville, image } =
    etudiant;

  return (
    <div className="detail-page">
      <div className="detail-container">
        <Link className="detail-back" to="/etudiants">
          ← Retour à la liste
        </Link>

        <div className="detail-card">
          <div className="detail-header">
            {image && (
              <img
                className="detail-photo"
                src={image}
                alt={`Photo de ${prenom} ${nom}`}
              />
            )}
            <div className="detail-identity">
              <h1 className="detail-name">
                {prenom} {nom}
              </h1>
              <p className="detail-subtitle">{filiere}</p>
              <span className="detail-badge">{groupe}</span>
            </div>
          </div>

          <dl className="detail-info">
            <div className="detail-row">
              <dt className="detail-label">Email</dt>
              <dd className="detail-value">
                <a href={`mailto:${email}`}>{email}</a>
              </dd>
            </div>
            <div className="detail-row">
              <dt className="detail-label">Téléphone</dt>
              <dd className="detail-value">{telephone}</dd>
            </div>
            <div className="detail-row">
              <dt className="detail-label">Année d'étude</dt>
              <dd className="detail-value">
                {anneeEtude}
                {Number(anneeEtude) === 1 ? "ère" : "ème"} année
              </dd>
            </div>
            <div className="detail-row">
              <dt className="detail-label">Ville</dt>
              <dd className="detail-value">{ville || "Non renseignée"}</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}

export default DetailEtudiant;