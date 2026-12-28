import { formatPrix } from "../utils/format";

const Panier = ({ produits, onSupprimer }) => {
  let total = 0;

  for (const produit of produits) {
    total = total + produit.price;
  }

  return (
    <div className="cart">
      {produits.length === 0 ? (
        <p className="cart__empty">Votre panier est vide</p>
      ) : (
        <ul className="cart__list">
          {produits.map((produit) => (
            <li className="cart__item" key={produit.id}>
              <span>{produit.title}</span>
              <span>{formatPrix(produit.price)}</span>
              <button
                className="cart__remove"
                type="button"
                onClick={() => onSupprimer(produit.id)}
              >
                Supprimer
              </button>
            </li>
          ))}
        </ul>
      )}
      <p className="cart__total">Total : {formatPrix(total)}</p>
    </div>
  );
};

export default Panier;
