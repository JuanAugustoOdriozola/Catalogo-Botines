import { useEffect, useMemo, useRef, useState } from "react";
import { CATALOG } from "../data/catalogData";
import { loadVariants } from "../data/loadVariants";
import { loadFolderVariants } from "../data/loadFolders";

const WHATSAPP = "542314548984"; // 👈 poné tu número
const STORAGE_KEY = "catalogo_botines_state_v1";
const money = (n) => "$ " + n.toLocaleString("es-AR");

function readSavedState() {
  let saved = {};

  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (raw) saved = JSON.parse(raw);
  } catch {
    // ignorar si sessionStorage no está disponible
  }

  try {
    const params = new URLSearchParams(window.location.search);
    if (params.get("brand")) saved.brandId = params.get("brand");
    if (params.get("model")) saved.modelId = params.get("model");
    if (params.get("design")) saved.designId = params.get("design");
    if (params.get("color")) saved.variantId = params.get("color");
    if (params.get("size")) saved.size = Number(params.get("size"));
  } catch {
    // ignorar si URLSearchParams falla
  }

  const brand = CATALOG.find((b) => b.id === saved.brandId) ?? CATALOG[0];
  const model =
    brand.models.find((m) => m.id === saved.modelId) ?? brand.models[0];
  const design =
    model?.designs.find((d) => d.id === saved.designId) ?? model?.designs[0];
  const size =
    typeof saved.size === "number" && design?.sizes.includes(saved.size)
      ? saved.size
      : null;

  return {
    brandId: brand.id,
    modelId: model?.id ?? null,
    designId: design?.id ?? null,
    variantId: saved.variantId || null,
    size,
  };
}

export default function Catalog() {
  const initial = useMemo(() => readSavedState(), []);

  const [brandId, setBrandId] = useState(initial.brandId);
  const brand = CATALOG.find((b) => b.id === brandId) ?? CATALOG[0];

  const [modelId, setModelId] = useState(initial.modelId);
  const model = brand.models.find((m) => m.id === modelId) ?? brand.models[0];

  const [designId, setDesignId] = useState(initial.designId);
  const design =
    model?.designs.find((d) => d.id === designId) ?? model?.designs[0];

  const variants = useMemo(() => {
    if (!design) return [];
    return design.layout === "folders"
      ? loadFolderVariants(design.folder)
      : loadVariants(
          design.folder,
          design.prefix,
          design.colorNames,
          design.merge,
        );
  }, [design]);

  const [variantId, setVariantId] = useState(initial.variantId);
  const variant = variants.find((v) => v.id === variantId) ?? variants[0];

  const [imgIdx, setImgIdx] = useState(0);
  const [size, setSize] = useState(initial.size);
  const [zoom, setZoom] = useState({ on: false, x: 50, y: 50 });
  const touchX = useRef(null);

  useEffect(() => {
    const activeBrandId = brand?.id ?? null;
    const activeModelId = model?.id ?? null;
    const activeDesignId = design?.id ?? null;
    const activeVariantId = variant?.id ?? null;

    try {
      window.sessionStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          brandId: activeBrandId,
          modelId: activeModelId,
          designId: activeDesignId,
          variantId: activeVariantId,
          size,
        }),
      );
    } catch {
      // ignorar si el navegador bloquea storage
    }

    try {
      const params = new URLSearchParams();
      if (activeBrandId) params.set("brand", activeBrandId);
      if (activeModelId) params.set("model", activeModelId);
      if (activeDesignId) params.set("design", activeDesignId);
      if (activeVariantId) params.set("color", activeVariantId);
      if (size) params.set("size", String(size));

      const query = params.toString();
      const nextUrl = query
        ? `${window.location.pathname}?${query}`
        : window.location.pathname;
      window.history.replaceState(null, "", nextUrl);
    } catch {
      // ignorar si Safari restringe replaceState
    }
  }, [brand?.id, model?.id, design?.id, variant?.id, size]);

  const reset = () => {
    setVariantId(null);
    setImgIdx(0);
    setSize(null);
  };

  const pickBrand = (id) => {
    const b = CATALOG.find((x) => x.id === id) ?? CATALOG[0];
    setBrandId(b.id);
    setModelId(b.models[0]?.id ?? null);
    setDesignId(b.models[0]?.designs[0]?.id ?? null);
    reset();
  };

  const pickModel = (id) => {
    const m = brand.models.find((x) => x.id === id);
    if (!m) return;
    setModelId(m.id);
    setDesignId(m.designs[0]?.id ?? null);
    reset();
  };

  const pickDesign = (id) => {
    setDesignId(id);
    reset();
  };

  const pickVariant = (id) => {
    setVariantId(id);
    setImgIdx(0);
  };

  // Navegación con flechas del teclado
  useEffect(() => {
    if (!variant) return;
    const onKey = (e) => {
      const n = variant.images.length;
      if (e.key === "ArrowRight") setImgIdx((i) => (i + 1) % n);
      if (e.key === "ArrowLeft") setImgIdx((i) => (i - 1 + n) % n);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [variant]);

  const onMove = (e) => {
    if (e.pointerType !== "mouse") return; // en celular no hay zoom por hover
    const r = e.currentTarget.getBoundingClientRect();
    setZoom({
      on: true,
      x: ((e.clientX - r.left) / r.width) * 100,
      y: ((e.clientY - r.top) / r.height) * 100,
    });
  };

  const onTouchStart = (e) => {
    touchX.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e) => {
    if (touchX.current === null || !variant) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    const n = variant.images.length;
    if (Math.abs(dx) > 40)
      setImgIdx((i) => (dx < 0 ? (i + 1) % n : (i - 1 + n) % n));
  };

  const waLink =
    design && variant
      ? `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
          `Me interesan los ${brand.name} ${design.title} (${variant.label})${size ? ` en el talle ${size}` : ""}`,
        )}`
      : "#";

  return (
    <div className="app">
      <header className="top">
        <h1>
          Catálogo de <span>Botines</span>
        </h1>
        <nav className="brands">
          {CATALOG.map((b) => (
            <button
              key={b.id}
              type="button"
              className={b.id === brandId ? "active" : ""}
              onClick={() => pickBrand(b.id)}
            >
              {b.name}
            </button>
          ))}
        </nav>
      </header>

      {brand.models.length === 0 && (
        <p className="empty">Próximamente: {brand.name}.</p>
      )}

      {brand.models.length > 0 && (
        <>
          <div className="tabs">
            {brand.models.map((m) => (
              <button
                key={m.id}
                type="button"
                className={m.id === model?.id ? "active" : ""}
                onClick={() => pickModel(m.id)}
              >
                {m.name}
                <small>{m.tagline}</small>
              </button>
            ))}
          </div>

          {model?.designs.length > 1 && (
            <div className="chips">
              {model.designs.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  className={d.id === design?.id ? "active" : ""}
                  onClick={() => pickDesign(d.id)}
                >
                  {d.title} <em>{d.badge}</em>
                </button>
              ))}
            </div>
          )}
        </>
      )}

      {design && variants.length === 0 && (
        <p className="empty">Todavía no hay fotos en esta categoría.</p>
      )}
      {model && !design && <p className="empty">Próximamente: {model.name}.</p>}

      {design && variant && (
        <main className="product">
          <section className="gallery">
            <div
              className="stage"
              onPointerMove={onMove}
              onPointerLeave={() => setZoom((z) => ({ ...z, on: false }))}
              onTouchStart={onTouchStart}
              onTouchEnd={onTouchEnd}
            >
              <img
                key={variant.images[imgIdx]}
                src={variant.images[imgIdx]}
                alt={`${design.title} ${variant.label}`}
                style={
                  zoom.on
                    ? {
                        transform: "scale(2)",
                        transformOrigin: `${zoom.x}% ${zoom.y}%`,
                      }
                    : undefined
                }
              />
              {variant.images.length > 1 && (
                <>
                  <button
                    type="button"
                    className="nav prev"
                    onClick={() =>
                      setImgIdx(
                        (imgIdx - 1 + variant.images.length) %
                          variant.images.length,
                      )
                    }
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    className="nav next"
                    onClick={() =>
                      setImgIdx((imgIdx + 1) % variant.images.length)
                    }
                  >
                    ›
                  </button>
                </>
              )}
              <span className="counter">
                {imgIdx + 1} / {variant.images.length}
              </span>
            </div>
            <div className="thumbs">
              {variant.images.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  className={i === imgIdx ? "active" : ""}
                  onClick={() => setImgIdx(i)}
                >
                  <img src={src} alt={`Vista ${i + 1}`} />
                </button>
              ))}
            </div>
          </section>

          <section className="info">
            <span className="badge">{design.badge}</span>
            <h2>{design.title}</h2>
            <p className="desc">{design.description}</p>
            <p className="price">{money(design.price)}</p>

            <h3>
              Color · <b>{variant.label}</b>{" "}
              <small>({variants.length} disponibles)</small>
            </h3>
            <div className="swatches">
              {variants.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  title={v.label}
                  className={v.id === variant.id ? "active" : ""}
                  onClick={() => pickVariant(v.id)}
                >
                  <img src={v.images[0]} alt={v.label} />
                </button>
              ))}
            </div>

              <h3>Talle (AR)</h3>
              <div className="sizes">
                {design.sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    className={s === size ? "active" : ""}
                    onClick={() => setSize(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>

            <a className="cta" href={waLink} target="_blank" rel="noreferrer">
              Consultar por WhatsApp
            </a>
          </section>
        </main>
      )}
    </div>
  );
}