import React from "react";
import "./CategorySplit.css";

export type CatalogCategory = "gloves" | "boots";

interface CategorySplitProps {
  title?: string;
  glovesImage: string;
  bootsImage: string;
  onSelectCategory: (category: CatalogCategory) => void;
}

export const CategorySplit: React.FC<CategorySplitProps> = ({
  title = "Elegí tu equipamiento",
  glovesImage,
  bootsImage,
  onSelectCategory,
}) => {
  return (
    <section className="category-split" aria-labelledby="category-split-title">
      <header className="category-split__header">
        <h2 id="category-split-title" className="category-split__title">
          {title}
        </h2>
      </header>

      <div className="category-split__grid">
        <button
          type="button"
          className="category-card category-card--gloves"
          onClick={() => onSelectCategory("gloves")}
        >
          <img
            src={glovesImage}
            alt="Guantes de arquero"
            className="category-card__img"
            loading="eager"
          />
          <div className="category-card__overlay">
            <span className="category-card__eyebrow">Arqueros</span>
            <strong className="category-card__label">Guantes</strong>
            <span className="category-card__cta">Ver catálogo →</span>
          </div>
        </button>

        <button
          type="button"
          className="category-card category-card--boots"
          onClick={() => onSelectCategory("boots")}
        >
          <img
            src={bootsImage}
            alt="Botines de fútbol"
            className="category-card__img"
            loading="eager"
          />
          <div className="category-card__overlay">
            <span className="category-card__eyebrow">Campo y sintético</span>
            <strong className="category-card__label">Botines</strong>
            <span className="category-card__cta">Ver catálogo →</span>
          </div>
        </button>
      </div>
    </section>
  );
};