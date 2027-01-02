import { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Section from "./components/Section";
import ProductList from "./components/ProductList";
import Panier from "./components/Panier";
import CategoryFilter from "./components/CategoryFilter";
import BarreRecherche from "./components/BarreRecherche";
import products, { categories } from "./data/produit";
import FormulaireContact from "./components/FormulaireContact";
import FormulaireCommande from "./components/FormulaireCommande";
import "./App.css";


const App = () => {
  const [produitsDansPanier, setProduitsDansPanier] = useState([]);
  const [favoris, setFavoris] = useState([]);
  const [categorieActive, setCategorieActive] = useState("Tous");
  const [Recherche, setRecherche] = useState("");
  const [nomCommandeConfirmee, setNomCommandeConfirmee] = useState("");

  const ajouterAuPanier = (idProduit) => {
    if (produitsDansPanier.includes(idProduit)) {
      return;
    }
setNomCommandeConfirmee("");
    setProduitsDansPanier([...produitsDansPanier, idProduit]);
  };

  const supprimerDuPanier = (idProduit) => {
    const nouveauPanier = produitsDansPanier.filter((id) => id !== idProduit);
    setProduitsDansPanier(nouveauPanier);
  };

  const basculerFavori = (productId) => {
    if (favoris.includes(productId)) {
      const nouveauxFavoris = favoris.filter((id) => id !== productId);
      setFavoris(nouveauxFavoris);
      return;
    }

    setFavoris([...favoris, productId]);
  };

  let produitsAffiches = products;

  if (categorieActive !== "Tous") {
    produitsAffiches = products.filter(
      (produit) => produit.category === categorieActive,
    );
  }

  produitsAffiches = produitsAffiches.filter((produit) =>
    produit.title.toLowerCase().includes(Recherche.toLowerCase()),
  );

  const produitsDuPanier = products.filter((produit) =>
    produitsDansPanier.includes(produit.id),
  );
const confirmerCommande = (nomClient) => {
  setProduitsDansPanier([]);
  setNomCommandeConfirmee(nomClient);
};
  return (
    <div className="app">
      <Header panierCount={produitsDansPanier.length} />

      <div>
        <Section titre="Categories">
          <CategoryFilter
            categories={categories}
            categorieActive={categorieActive}
            onSelect={setCategorieActive}
          />
        </Section>

        <Section titre="Nos produits">
          <BarreRecherche
            termeRecherche={Recherche}
            onChange={setRecherche}
          />

          <ProductList
            products={produitsAffiches}
            produitsDansPanier={produitsDansPanier}
            favoris={favoris}
            onAjouterAuPanier={ajouterAuPanier}
            onBasculerFavori={basculerFavori}
          />
        </Section>

        <Section titre="Mon panier">
          <Panier
            produits={produitsDuPanier}
            onSupprimer={supprimerDuPanier}
          />
          <FormulaireCommande
            produits={produitsDuPanier}
            onConfirmerCommande={confirmerCommande}
            nomCommandeConfirmee={nomCommandeConfirmee}
          />
        </Section>

        <Section titre="Contactez-nous">
          <FormulaireContact />
        </Section>
      </div>

      <Footer />
    </div>
  );
};

export default App;