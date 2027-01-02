const CategoryFilter = ({ categories, categorieActive, onSelect }) => {
  const options = ["Tous", ...categories];

  return (
    <div className="category-filter" aria-label="Filtrer par catégorie">
      {options.map((category) => {
        const estSelectionnee = categorieActive === category;
        const nomCategorie =
          category.charAt(0).toUpperCase() + category.slice(1);
        let className = "category-filter__button";

        if (estSelectionnee) {
          className = className + " category-filter__button--active";
        }

        return (
          <button
            className={className}
            key={category}
            type="button"
            aria-pressed={estSelectionnee}
            onClick={() => onSelect(category)}
          >
            {nomCategorie}
          </button>
        );
      })}
    </div>
  );
};

export default CategoryFilter;
