export interface Design {
  id: string;
  title: string;
  badge: string;                       // Fútbol 11, Futsal, etc.
  price: number;
  folder: string;                      // relativa a src/assets
  sizes?: number[];
  layout?: 'folders';                  // 'folders' = una carpeta por botín. Sin esto: formato viejo
  prefix?: string;                     // solo formato viejo
  colorNames?: Record<string, string>; // solo formato viejo
  merge?: Record<string, string>;  
  sizeRange?: [number, number];       // solo formato viejo
}
export interface Model { id: string; name: string; tagline: string; designs: Design[] }
export interface Brand { id: string; name: string; models: Model[] }

const SIZES = [35, 35.5, 36, 36.5, 37, 37.5, 38, 38.5, 39, 39.5, 40, 40.5, 41, 41.5, 42, 42.5, 43, 43.5, 44, 44.5, 45];
const SIZES_KIDS = [27, 27.5, 28, 28.5, 29, 29.5, 30, 30.5, 31, 31.5, 32, 32.5, 33, 33.5, 34, 34.5, 35];
const SIZES_X = [39, 39.5, 40, 40.5, 41, 41.5, 42, 42.5, 43, 43.5, 44, 44.5, 45];

// Crea los 3 diseños estándar de un modelo de Nike
const nikeDesigns = (model: string, name: string): Design[] => [
  {
    id: `${model}-con-cordones-f11`,
    title: `${name} · Con cordones`,
    badge: 'Fútbol 11',
    price: 149999,
    folder: `nike/${model}/f11-cordones`,
    layout: 'folders',
    sizes: SIZES,
  },
  {
    id: `${model}-sin-cordones-f11`,
    title: `${name} · Sin cordones`,
    badge: 'Fútbol 11',
    price: 149999,
    folder: `nike/${model}/f11-sinCordones`,
    layout: 'folders',
    sizes: SIZES,
  },
  {
    id: `${model}-f5`,
    title: name,
    badge: 'Fútbol 5',
    price: 149999,
    folder: `nike/${model}/f5`,
    layout: 'folders',
    sizes: SIZES,
  },
];

export const CATALOG: Brand[] = [
  {
    id: 'adidas',
    name: 'Adidas',
    models: [
      {
        id: 'f50',
        name: 'F50',
        tagline: 'Velocidad',
        designs: [
          {
            id: 'f50-sin-cordones-f11',
            title: 'F50 · Sin cordones',
            badge: 'Fútbol 11',
            price: 149999,
            folder: 'adidas/f50/f11-sinCordones',
            layout: 'folders',
            sizes: SIZES,
          },
          {
            id: 'f50-con-cordones-f11',
            title: 'F50 · Con cordones',
            badge: 'Fútbol 11',
            price: 149999,
            folder: 'adidas/f50/f11-cordones',
            layout: 'folders',
            sizes: SIZES,
          },
          {
            id: 'f50-f5',
            title: 'F50',
            badge: 'Fútbol 5',
            price: 149999,
            folder: 'adidas/f50/f5',
            layout: 'folders',
            sizes: SIZES,
          },
          {
            id: 'f50-f11-messi',
            title: 'F50 · Messi',
            badge: 'Fútbol 11',
            price: 149999,
            folder: 'adidas/messi-sinCordones',
            layout: 'folders',
            prefix: 'f50',
            sizes: SIZES,
          },
        ],
      },
      {
        id: 'f50-2',
        name: 'F50 2',
        tagline: 'Velocidad',
        designs: [
          {
            id: 'f50-2-con-cordones-f11',
            title: 'F50 2 · Con cordones',
            badge: 'Fútbol 11',
            price: 149999,
            folder: 'adidas/f50-2/f11-cordones',
            layout: 'folders',
            sizes: SIZES,
          },
          {
            id: 'f50-2-sin-cordones-f11',
            title: 'F50 2 · Sin cordones',
            badge: 'Fútbol 11',
            price: 149999,
            folder: 'adidas/f50-2/f11-sinCordones',
            layout: 'folders',
            sizes: SIZES,
          },
          {
            id: 'f50-2-f5',
            title: 'F50 2 ',
            badge: 'Fútbol 5',
            price: 149999,
            folder: 'adidas/f50-2/f5',
            layout: 'folders',
            sizes: SIZES,
          },
        ],
      },
      {
        id: 'x',
        name: 'Adidas X',
        tagline: 'Velocidad',
        designs: [
          {
            id: 'f50-2-con-cordones-f11',
            title: 'Adidas X · Con cordones',
            badge: 'Fútbol 11',
            price: 149999,
            folder: 'adidas/X/f11',
            layout: 'folders',
            sizes: SIZES_X,
            sizeRange: [39, 45],
          },
          {
            id: 'f50-2-f5',
            title: 'Adidas X ',
            badge: 'Fútbol 5',
            price: 149999,
            folder: 'adidas/X/f5',
            layout: 'folders',
            sizes: SIZES_X,
            sizeRange: [39, 45],
          },
        ],
      },
      {
        id: 'predator',
        name: 'Predator 26',
        tagline: 'Efecto y potencia',
        designs: [
          {
            id: 'predator-sin-cordones-f11',
            title: 'Predator 26 · Sin cordones',
            badge: 'Fútbol 11',
            price: 149999,
            folder: 'adidas/predator/f11',
            layout: 'folders',
            sizes: SIZES,
          },
          {
            id: 'predator-con-cordones-f11',
            title: 'Predator 26 · Con cordones',
            badge: 'Fútbol 11',
            price: 149999,
            folder: 'adidas/predator/f11-cordones',
            layout: 'folders',
            sizes: SIZES,
          },
          {
            id: 'predator-con-lengua-f11',
            title: 'Predator 26 · Con lengua',
            badge: 'Fútbol 11',
            price: 149999,
            folder: 'adidas/predator/f11-lengua',
            layout: 'folders',
            sizes: SIZES,
          },
          {
            id: 'predator-f5',
            title: 'Predator 26',
            badge: 'Fútbol 5',
            price: 149999,
            folder: 'adidas/predator/f5',
            layout: 'folders',
            sizes: SIZES,
          },
        ],
      },

      {
        id: 'predator-2',
        name: 'Predator 27',
        tagline: 'Efecto y potencia',
        designs: [
          {
            id: 'predator-sin-cordones-f11-27',
            title: 'Predator 27 · Sin cordones',
            badge: 'Fútbol 11',
            price: 149999,
            folder: 'adidas/predator-27/f11-sinCordones',
            layout: 'folders',
            sizes: SIZES,
            sizeRange: [36, 45],
          },
          {
            id: 'predator-con-cordones-f11-27',
            title: 'Predator 27 · Con cordones',
            badge: 'Fútbol 11',
            price: 149999,
            folder: 'adidas/predator-27/f11-cordones',
            layout: 'folders',
            sizes: SIZES,
            sizeRange: [36, 45],
          },
          {
            id: 'predator-con-lengua-f11-27',
            title: 'Predator 27 · Con lengua',
            badge: 'Fútbol 11',
            price: 149999,
            folder: 'adidas/predator-27/f11-Lengua',
            layout: 'folders',
            sizes: SIZES,
            sizeRange: [36, 45],
          },
          {
            id: 'predator-f5-27',
            title: 'Predator 27',
            badge: 'Fútbol 5',
            price: 149999,
            folder: 'adidas/predator-27/f5',
            layout: 'folders',
            sizes: SIZES_X,
            sizeRange: [36, 45],
          },
        ],
      },
      
      {
        id: 'copa',
        name: 'Copa',
        tagline: 'Toque clásico',
        designs: [
          {
            id: 'copa-sin-cordones-f11',
            title: 'Copa · Sin cordones',
            badge: 'Fútbol 11',
            price: 149999,
            folder: 'adidas/copa/f11',
            layout: 'folders',
            sizes: SIZES,
          },
          {
            id: 'copa-con-cordones-f11',
            title: 'Copa · Con cordones',
            badge: 'Fútbol 11',
            price: 149999,
            folder: 'adidas/copa/f11-cordones',
            layout: 'folders',
            sizes: SIZES,
          },
          {
            id: 'copa-f5',
            title: 'Copa',
            badge: 'Fútbol 5',
            price: 149999,
            folder: 'adidas/copa/f5',
            layout: 'folders',
            sizes: SIZES,
          },
        ],
      },
    ],
  },
  {
    id: 'nike',
    name: 'Nike',
    models: [
      { id: 'gx3', name: 'Phantom GX3', tagline: 'Control y precisión', designs: nikeDesigns('gx3', 'Phantom GX3') },
      {
        id: 'gx2',
        name: 'Phantom GX2',
        tagline: 'Control y precisión',
        designs: nikeDesigns('gx2', 'Phantom GX2').filter((d) => !d.id.includes('sin-cordones')),
      },
      {
        id: 'mercurial',
        name: 'Mercurial 1',
        tagline: 'Velocidad',
        designs: nikeDesigns('mercurial', 'Mercurial 1').filter((d) => !d.id.includes('sin-cordones')),
      },
      {
        id: 'mercurial-2',
        name: 'Mercurial 2',
        tagline: 'Velocidad',
        designs: nikeDesigns('mercurial-2', 'Mercurial 2').filter((d) => !d.id.includes('sin-cordones')),
      },
      {
        id: 'mercurial-3',
        name: 'Mercurial 3',
        tagline: 'Velocidad',
        designs: nikeDesigns('mercurial-3', 'Mercurial 3').filter((d) => !d.id.includes('sin-cordones')),
      },
      {
        id: 'tiempo',
        name: 'Tiempo',
        tagline: 'Control y precisión',
        designs: nikeDesigns('tiempo', 'Tiempo').filter((d) => !d.id.includes('sin-cordones')),
      },
      {
        id: 'futsal',
        name: 'Nike Futsal',
        tagline: 'Velocidad',
        designs: [
          {
            id: 'futsal-f5',
            title: 'Nike Futsal',
            badge: 'Fútbol sala',
            price: 140000,
            folder: 'nike/futsal/futsal',
            layout: 'folders',
            sizes: SIZES,
          },
        ],
      },
    ],
  },
  {
    id: 'puma',
    name: 'Puma',
    models: [
      {
        id: 'puma-1',
        name: 'Puma 1',
        tagline: 'Comodidad',
        designs: [
          {
            id: 'puma-1-con-cordones-f11',
            title: 'Puma 1 ',
            badge: 'Fútbol 11',
            price: 149999,
            folder: 'puma/f11-cordones',
            layout: 'folders',
            sizes: SIZES,
          },
          {
            id: 'puma-1-f5',
            title: 'Puma 1',
            badge: 'Fútbol 5',
            price: 149999,
            folder: 'puma/f5',
            layout: 'folders',
            sizes: SIZES,
          },
        ],
      },
      {
        id: 'puma-2',
        name: 'Puma 2',
        tagline: 'Comodidad',
        designs: [
          {
            id: 'puma-2-con-cordones-f11',
            title: 'Puma 2',
            badge: 'Fútbol 11',
            price: 149999,
            folder: 'puma/f11-cordones-2',
            layout: 'folders',
            sizes: SIZES,
          },
        ],
      },
    ],
  },
  {
    id: 'Joma',
    name: 'Joma',
    models: [
      {
        id: 'joma',
        name: 'Joma',
        tagline: 'Comodidad',
        designs: [
          {
            id: 'Joma-Futsal',
            title: 'Joma ',
            badge: 'Fútsal',
            price: 140.000,
            folder: 'joma/futsal',
            layout: 'folders',
            sizes: SIZES_X,
          },
        ],
      },
    ],
  },
  {
    id: 'kids',
    name: 'Kids',
    models: [
      {
        id: 'kids',
        name: 'Botines Kids',
        tagline: 'Talle 27 al 35',
        designs: [
          {
            id: 'kids-f11',
            title: 'Kids · Fútbol 11',
            badge: 'Fútbol 11',
            price: 140000,
            folder: 'kids/f11',
            layout: 'folders',
            sizes: SIZES_KIDS,
          },
          {
            id: 'kids-f5',
            title: 'Kids · Fútbol 5',
            badge: 'Fútbol 5',
            price: 140000,
            folder: 'kids/f5',
            layout: 'folders',
            sizes: SIZES_KIDS,
          },
        ],
      },
    ],
  },
];

const PRECIO_F11 = 150000;
const PRECIO_RESTO = 140000;

for (const brand of CATALOG) {
  for (const model of brand.models) {
    for (const design of model.designs) {
      design.price = /\b11\b/.test(design.badge) ? PRECIO_F11 : PRECIO_RESTO;
    }
  }
}