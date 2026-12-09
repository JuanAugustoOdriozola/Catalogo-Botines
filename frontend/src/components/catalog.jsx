import { useEffect, useMemo, useRef, useState } from "react";
import { CATALOG as DEFAULT_CATALOG } from "../data/catalogData";
import { loadVariants } from "../data/loadVariants";
import { loadFolderVariants } from "../data/loadFolders";

const WHATSAPP_JUAN = "542314548984"; // Capital
const WHATSAPP_PAKITO = "5492215434115"; // Henderson y la zona (221 543 4115)
const money = (n) => "$ " + Number(n).toLocaleString("es-AR");

function readSavedState(sourceCatalog, storageKey) {
  let saved = {};

  try {
    const raw = window.sessionStorage.getItem(storageKey);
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

  const brand =
    sourceCatalog.find((b) => b.id === saved.brandId) ?? sourceCatalog[0];
  const model =
    brand?.models.find((m) => m.id === saved.modelId) ?? brand?.models[0];
  const design =
    model?.designs.find((d) => d.id === saved.designId) ?? model?.designs[0];
  const size =
    typeof saved.size === "number" && design?.sizes?.includes(saved.size)
      ? saved.size
      : null;

  return {
    brandId: brand?.id ?? null,
    modelId: model?.id ?? null,
    designId: design?.id ?? null,
    variantId: saved.variantId || null,
    size,
  };
}

export default function Catalog({
  items = DEFAULT_CATALOG,
  kind = "boots", // "boots" | "gloves"
  syncUrl = true,
}) {
  const isGloves = kind === "gloves";
  const storageKey = isGloves
    ? "catalogo_guantes_state_v1"
    : "catalogo_botines_state_v1";

  const initial = useMemo(
    () => readSavedState(items, storageKey),
    [items, storageKey]
  );

  const [brandId, setBrandId] = useState(initial.brandId);
  const brand = items.find((b) => b.id === brandId) ?? items[0];

  const [modelId, setModelId] = useState(initial.modelId);
  const model =
    brand?.models.find((m) => m.id === modelId) ?? brand?.models[0];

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
          design.merge
        );
  }, [design]);

  const [variantId, setVariantId] = useState(initial.variantId);
  const variant = variants.find((v) => v.id === variantId) ?? variants[0];

  const [imgIdx, setImgIdx] = useState(0);
  const [size, setSize] = useState(initial.size);
  const [zoom, setZoom] = useState({ on: false, x: 50, y: 50 });
  const [waModalOpen, setWaModalOpen] = useState(false);
  const touchX = useRef(null);

  useEffect(() => {
    const activeBrandId = brand?.id ?? null;
    const activeModelId = model?.id ?? null;
    const activeDesignId = design?.id ?? null;
    const activeVariantId = variant?.id ?? null;

    try {
      window.sessionStorage.setItem(
        storageKey,
        JSON.stringify({
          brandId: activeBrandId,
          modelId: activeModelId,
          designId: activeDesignId,
          variantId: activeVariantId,
          size,
        })
      );
    } catch {
      // ignorar si el navegador bloquea storage
    }

    if (!syncUrl) return;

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
  }, [
    storageKey,
    syncUrl,
    brand?.id,
    model?.id,
    design?.id,
    variant?.id,
    size,
  ]);

  const reset = () => {
    setVariantId(null);
    setImgIdx(0);
    setSize(null);
  };

  const pickBrand = (id) => {
    const b = items.find((x) => x.id === id) ?? items[0];
    setBrandId(b.id);
    setModelId(b.models[0]?.id ?? null);
    setDesignId(b.models[0]?.designs[0]?.id ?? null);
    reset();
  };

  const pickModel = (id) => {
    const m = brand?.models.find((x) => x.id === id);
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

  // Navegación con flechas del teclado y cierre del modal con Escape
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        setWaModalOpen(false);
        return;
      }
      if (waModalOpen || !variant?.images?.length) return;
      const n = variant.images.length;
      if (e.key === "ArrowRight") setImgIdx((i) => (i + 1) % n);
      if (e.key === "ArrowLeft") setImgIdx((i) => (i - 1 + n) % n);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [variant, waModalOpen]);

  const onMove = (e) => {
    if (e.pointerType !== "mouse") return;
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
    if (touchX.current === null || !variant?.images?.length) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    const n = variant.images.length;
    if (Math.abs(dx) > 40) {
      setImgIdx((i) => (dx < 0 ? (i + 1) % n : (i - 1 + n) % n));
    }
  };

  const itemNoun = isGloves ? "los guantes" : "los botines";
  const encodedText =
    design && variant && brand
      ? encodeURIComponent(
          `Me interesan ${itemNoun} ${brand.name} ${design.title} (${variant.label})${size ? ` en el talle ${size}` : ""}`
        )
      : "";

  const waJuanLink = encodedText
    ? `https://wa.me/${WHATSAPP_JUAN}?text=${encodedText}`
    : "#";
  const waPakitoLink = encodedText
    ? `https://wa.me/${WHATSAPP_PAKITO}?text=${encodedText}`
    : "#";

  return (
    <div className="app">
      <header className="top">
        <h1>
          Catálogo de <span>{isGloves ? "Guantes" : "Botines"}</span>
        </h1>
        <nav className="brands">
          {items.map((b) => (
            <button
              key={b.id}
              type="button"
              className={b.id === brand?.id ? "active" : ""}
              onClick={() => pickBrand(b.id)}
            >
              {b.name}
            </button>
          ))}
        </nav>
      </header>

      {brand && brand.models.length === 0 && (
        <p className="empty">Próximamente: {brand.name}.</p>
      )}

      {brand && brand.models.length > 0 && (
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
                          variant.images.length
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
            {design.description && <p className="desc">{design.description}</p>}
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

            <h3>{isGloves ? "Talle (Guante)" : "Talle (AR)"}</h3>
            <div className="sizes">
              {design.sizes?.map((s) => (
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

            <button
              type="button"
              className="cta"
              onClick={() => setWaModalOpen(true)}
            >
              Consultar por WhatsApp
            </button>
          </section>
        </main>
      )}

      {waModalOpen && (
        <div
          className="wa-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="wa-modal-title"
          onClick={() => setWaModalOpen(false)}
        >
          <div className="wa-modal" onClick={(e) => e.stopPropagation()}>
            <h3 id="wa-modal-title">Elegí con quién hablar</h3>
            <div className="wa-options">
              <a
                className="wa-option"
                href={waJuanLink}
                target="_blank"
                rel="noreferrer"
                onClick={() => setWaModalOpen(false)}
              >
                <strong>Juan (Capital)</strong>
                <span>WhatsApp · Capital</span>
              </a>
              <a
                className="wa-option"
                href={waPakitoLink}
                target="_blank"
                rel="noreferrer"
                onClick={() => setWaModalOpen(false)}
              >
                <strong>Pakito (Henderson y la zona)</strong>
                <span>WhatsApp · 221 543 4115</span>
              </a>
            </div>
            <button
              type="button"
              className="wa-close"
              onClick={() => setWaModalOpen(false)}
            >
              Cancelar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}