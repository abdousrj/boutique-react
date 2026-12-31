const BarreRecherche = ({ Recherche, onChange }) => {
  return (
    <input
      className="search-bar"
      type="search"
      value={Recherche}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Rechercher un produit"
    />
  );
};

export default BarreRecherche;