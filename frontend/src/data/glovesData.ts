import type { Brand, Design } from "./catalogData";

const GLOVE_SIZES = [6, 7,  8, 9, 10, ];
const PRECIO_GUANTE = 95000;

const makeGloveDesign = (
  id: string,
  title: string,
  badge: string,
  folder: string,
): Design => ({
  id,
  title,
  badge,
  price: PRECIO_GUANTE,
  folder,
  layout: "folders",
  sizes: GLOVE_SIZES,
});

export const GLOVES_CATALOG: Brand[] = [
  {
    id: "adidas",
    name: "Adidas",
    models: [
      {
        id: "adidas-todos",
        name: "Adidas",
        tagline: "Agarre y control",
        designs: [
          makeGloveDesign(
            "adidas-guantes",
            "Guantes Adidas",
            "Adidas",
            "guantes/adidas",
          ),
        ],
      },
    ],
  },
  {
    id: "nike",
    name: "Nike",
    models: [
      {
        id: "nike-todos",
        name: "Nike",
        tagline: "Agarre y control",
        designs: [
          makeGloveDesign(
            "nike-guantes",
            "Guantes Nike",
            "Nike",
            "guantes/nike",
          ),
        ],
      },
    ],
  },
  {
    id: "puma",
    name: "Puma",
    models: [
      {
        id: "puma-todos",
        name: "Puma",
        tagline: "Agarre y control",
        designs: [
          makeGloveDesign(
            "puma-guantes",
            "Guantes Puma",
            "Puma",
            "guantes/puma",
          ),
        ],
      },
    ],
  },
  {
    id: "reusch",
    name: "Reusch",
    models: [
      {
        id: "Reusch",
        name: "Reusch",
        tagline: "Agarre y control",
        designs: [
          makeGloveDesign(
            "Reusch-guantes",
            "Guantes Reusch",
            "Resuch",
            "guantes/reusch",
          ),
        ],
      },
    ],
  },
  
];

for (const brand of GLOVES_CATALOG) {
  for (const model of brand.models) {
    for (const design of model.designs) {
      design.price = PRECIO_GUANTE;
    }
  }
}