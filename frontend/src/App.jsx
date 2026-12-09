import { useEffect, useState } from "react";
import Catalog from "./components/catalog";
import { CategorySplit } from "./components/CategorySplit";
import { CATALOG } from "./data/catalogData";
import { GLOVES_CATALOG } from "./data/glovesData";
import glovesCoverImg from "./assets/portada/guantes/1.webp";
import bootsCoverImg from "./assets/portada/botines/1.png";
import "./App.css";

const CAT_STORAGE_KEY = "catalogo_active_category_v1";

const GLOVES_COVER = glovesCoverImg;
const BOOTS_COVER = bootsCoverImg;

function readInitialCategory() {
  try {
    const params = new URLSearchParams(window.location.search);
    const paramCat = params.get("cat");
    if (paramCat === "gloves" || paramCat === "boots") {
      return paramCat;
    }
  } catch {
    // ignorar si URLSearchParams no está disponible
  }

  try {
    const saved = window.sessionStorage.getItem(CAT_STORAGE_KEY);
    if (saved === "gloves" || saved === "boots") {
      return saved;
    }
  } catch {
    // ignorar si sessionStorage no está disponible
  }

  return null;
}

export default function App() {
  const [category, setCategory] = useState(readInitialCategory);

  useEffect(() => {
    try {
      if (category) {
        window.sessionStorage.setItem(CAT_STORAGE_KEY, category);
      } else {
        window.sessionStorage.removeItem(CAT_STORAGE_KEY);
      }
    } catch {
      // ignorar si el navegador bloquea storage
    }

    try {
      const params = new URLSearchParams(window.location.search);
      if (category) {
        params.set("cat", category);
      } else {
        params.delete("cat");
        params.delete("brand");
        params.delete("model");
        params.delete("design");
        params.delete("color");
        params.delete("size");
      }

      const query = params.toString();
      const nextUrl = query
        ? `${window.location.pathname}?${query}`
        : window.location.pathname;
      window.history.replaceState(null, "", nextUrl);
    } catch {
      // ignorar si replaceState falla
    }
  }, [category]);

  if (!category) {
    return (
      <div className="app-shell">
        <CategorySplit
          title="Botines Kid´s"
          glovesImage={GLOVES_COVER}
          bootsImage={BOOTS_COVER}
          onSelectCategory={(nextCat) => setCategory(nextCat)}
        />
      </div>
    );
  }

  const isBoots = category === "boots";
  const nextCategory = isBoots ? "gloves" : "boots";
  const nextImage = isBoots ? GLOVES_COVER : BOOTS_COVER;
  const nextAlt = isBoots ? "Ir a catálogo de Guantes" : "Ir a catálogo de Botines";

  return (
    <div className="app-shell">
      <div className="catalog-switchbar">
        <button
          type="button"
          className="category-home-btn"
          onClick={() => setCategory(null)}
        >
          ← Elegir catálogo
        </button>

        <button
          type="button"
          className="category-img-btn"
          onClick={() => setCategory(nextCategory)}
          aria-label={nextAlt}
          title={nextAlt}
        >
          <img src={nextImage} alt={nextAlt} />
        </button>
      </div>

      {isBoots ? (
        <Catalog key="boots-catalog" items={CATALOG} kind="boots" />
      ) : (
        <Catalog key="gloves-catalog" items={GLOVES_CATALOG} kind="gloves" />
      )}
    </div>
  );
}