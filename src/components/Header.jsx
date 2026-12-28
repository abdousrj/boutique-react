const Header = ({ panierCount }) => {
  return (
    <header className="header">
      <h1 className="header__logo">Ma Boutique</h1>
      <nav className="header__nav">
        <a href="Accueil.html">Accueil</a>
        <a href="Produits.html">Produits</a>
        <a href="Panier.html">Panier ({panierCount})</a>
      </nav>
    </header>
  );
};

export default Header;
