import { useState } from "react";

const FormulaireContact = () => {
  const [formulaire, setFormulaire] = useState({
    nom: "",
    email: "",
    message: "",
  });

  const [confirmation, setConfirmation] = useState("");

  const modifierChamp = (e) => {
    const { name, value } = e.target;

    setFormulaire({
      ...formulaire,
      [name]: value,
    });
  };

  const envoyerMessage = (e) => {
    e.preventDefault();

    setConfirmation("Merci votre message est envoyé");

    setFormulaire({
      nom: "",
      email: "",
      message: "",
    });
  };

  return (
    <form className="contact-form" onSubmit={envoyerMessage}>
      <input
        type="text"
        name="nom"
        placeholder="Nom"
        value={formulaire.nom}
        onChange={modifierChamp}
        required
      />

      <input
        type="email"
        name="email"
        placeholder="E-mail"
        value={formulaire.email}
        onChange={modifierChamp}
        required
      />

      <textarea
        name="message"
        placeholder="Message"
        value={formulaire.message}
        onChange={modifierChamp}
        required
      />

      <button type="submit">Envoyer</button>

      {confirmation && (
        <p className="form-confirmation">{confirmation}</p>
      )}
    </form>
  );
};

export default FormulaireContact;
