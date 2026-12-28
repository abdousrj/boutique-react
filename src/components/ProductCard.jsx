import { formatPrix } from "../utils/format";

const ProductCard = ({
  produit,
  estDansPanier,
  estFavori,
  onBasculerFavori,
  onAjouterAuPanier,
}) => {
  const estPromo = produit.discountPercentage > 10;
  const stockLimite = produit.stock < 10;

  return (
    <article className="card">
      <div className="card__badges">
        {estPromo && <span className="badge badge--promo">Promo</span>}
        {stockLimite && <span className="badge badge--stock">Stock limite</span>}
      </div>
      <img className="card__image" src={produit.thumbnail} alt={produit.title} />
      <h3 className="card__title">{produit.title}</h3>
      <p className="card__price">{formatPrix(produit.price)}</p>
      <div className="card__actions">
        <button
          className={`card__favorite${estFavori ? " card__favorite--active" : ""}`}
          type="button"
          aria-label={estFavori ? `Retirer ${produit.title} des favoris` : `Ajouter ${produit.title} aux favoris`}
          aria-pressed={estFavori}
          onClick={onBasculerFavori}
        >
          {estFavori ? "♥" : "♡"}
        </button>
        <button
          className="card__button"
          type="button"
          onClick={onAjouterAuPanier}
          aria-label={estDansPanier ? `${produit.title} est deja dans le panier` : `Ajouter ${produit.title} au panier`}
        >
          Add to cart
        </button>
      </div>
    </article>
  );
};

export default ProductCard;
