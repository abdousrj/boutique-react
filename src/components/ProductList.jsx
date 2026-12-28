import ProductCard from "./ProductCard";

const ProductList = ({
  products,
  produitsDansPanier,
  favoris,
  onAjouterAuPanier,
  onBasculerFavori,
}) => {
  return (
    <div className="product-list">
      {products.map((produit) => {
        const estDansPanier = produitsDansPanier.includes(produit.id);
        const estFavori = favoris.includes(produit.id);

        return (
          <ProductCard
            key={produit.id}
            produit={produit}
            estDansPanier={estDansPanier}
            estFavori={estFavori}
            onBasculerFavori={() => onBasculerFavori(produit.id)}
            onAjouterAuPanier={() => onAjouterAuPanier(produit.id)}
          />
        );
      })}
    </div>
  );
};

export default ProductList;
