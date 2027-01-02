import { useState } from "react";

const FormulaireCommande = ({
  produits,
  onConfirmerCommande,
  nomCommandeConfirmee,
}) => {
  const [coordonnees, setCoordonnees] = useState({
    nom: "",
    adresse: "",
    telephone: "",
    paiement: "livraison",
  });

  const modifierChamp = (e) => {
    const { name, value } = e.target;

    setCoordonnees({
      ...coordonnees,
      [name]: value,
    });
  };

  const confirmerCommande = (e) => {
    e.preventDefault();

    onConfirmerCommande(coordonnees.nom);

    setCoordonnees({
      nom: "",
      adresse: "",
      telephone: "",
      paiement: "livraison",
    });
  };

  if (produits.length === 0) {
    if (nomCommandeConfirmee === "") {
      return null;
    }

    return (
      <p className="order-confirmation">
        Merci {nomCommandeConfirmee} votre commande est enregistrée
      </p>
    );
  }

  return (
    <form className="order-form" onSubmit={confirmerCommande}>
      <input
        type="text"
        name="nom"
        placeholder="Nom"
        value={coordonnees.nom}
        onChange={modifierChamp}
        required
      />

      <input
        type="text"
        name="adresse"
        placeholder="Adresse"
        value={coordonnees.adresse}
        onChange={modifierChamp}
        required
      />

      <input
        type="tel"
        name="telephone"
        placeholder="Téléphone"
        value={coordonnees.telephone}
        onChange={modifierChamp}
        required
      />

      <select
        name="paiement"
        value={coordonnees.paiement}
        onChange={modifierChamp}
      >
        <option value="livraison">Paiement à la livraison</option>
        <option value="carte">Carte bancaire</option>
      </select>

      <button type="submit">Confirmer la commande</button>
    </form>
  );
};

export default FormulaireCommande;
