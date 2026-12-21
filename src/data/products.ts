import type { Product } from "../types/product";
import { SHOW_DEMO_PRODUCTS } from "./site";

/**
 * ============================================================
 *  CATÁLOGO DE PRODUTOS — ÚNICA fonte de dados do site
 * ============================================================
 *
 *  Para ADICIONAR um produto: copie um bloco, mude o id/slug e preencha.
 *  Para EDITAR preço/descrição: altere o campo. (price: 49.9  →  R$ 49,90)
 *  Para REMOVER do site sem apagar: active: false
 *  Para marcar como esgotado: available: false
 *
 *  Os itens abaixo com demo: true são APENAS EXEMPLOS de layout.
 *  Eles não são produtos reais e somem quando SHOW_DEMO_PRODUCTS = false
 *  (em src/data/site.ts).
 */
const catalog: Product[] = [
  // ---------- EXEMPLOS (substitua pelos produtos reais) ----------
  {
    id: "demo-home-spray",
    slug: "exemplo-home-spray",
    name: "Home Spray — exemplo",
    category: "home-spray",
    description:
      "Item de exemplo para demonstrar o layout do catálogo. Substitua pelos dados reais do seu produto em src/data/products.ts.",
    fragrance: null,
    size: null,
    price: null,
    images: [],
    featured: true,
    active: false,
    available: false,
    demo: true,
  },
  {
    id: "demo-difusor",
    slug: "exemplo-difusor-de-vareta",
    name: "Difusor de Vareta — exemplo",
    category: "difusor",
    description:
      "Item de exemplo para demonstrar o layout do catálogo. Substitua pelos dados reais do seu produto em src/data/products.ts.",
    fragrance: null,
    size: null,
    price: null,
    images: [],
    featured: true,
    active: false,
    available: false,
    demo: true,
  },
  {
    id: "demo-vela",
    slug: "exemplo-vela-aromatica",
    name: "Vela Aromática — exemplo",
    category: "vela",
    description:
      "Itemteste de exemplo para demonstrar o layout do catálogo. Substitua pelos dados reais do seu produto em src/data/products.ts.",
    fragrance: null,
    size: null,
    price: null,
    images: [],
    featured: true,
    active: false,
    available: false,
    demo: true,
  },
  {
    id: "demo-sabonete",
    slug: "exemplo-sabonete-artesanal",
    name: "Sabonete Artesanal — exemplo",
    category: "sabonete",
    description:
      "Item de exemplo para demonstrar o layout do catálogo. Substitua pelos dados reais do seu produto em src/data/products.ts.",
    fragrance: null,
    size: null,
    price: null,
    images: ["/images/products/sabonete-cereja-avela-1.jpg"],
    featured: true,
    active: false,
    available: false,
    demo: true,
  },
  {
    id: "demo-kit",
    slug: "exemplo-kit-presenteavel",
    name: "Kit Presenteável — exemplo",
    category: "kit",
    description:
      "Item de exemplo para demonstrar o layout do catálogo. Substitua pelos dados reais do seu produto em src/data/products.ts.",
    fragrance: null,
    size: null,
    price: null,
    images: [],
    featured: false,
    active: false,
    available: false,
    demo: true,
  },

  // ---------- PRODUTOS REAIS ----------
  {
    id: "sabonete-alecrim",
    slug: "sabonete-artesanal-alecrim",
    name: "Sabonete Artesanal de Alecrim",
    category: "sabonete",
    description:
      "Frescor herbal para começar o dia. Sabonete artesanal verde-claro em formato de rosa, com aroma de alecrim e sensação de banho limpo e revigorante. Limpa, higieniza e perfuma.",
    fragrance: "Alecrim",
    size: "90g",
    price: 24.9,
    images: ["/images/products/sabonete-alecrim-1.svg"],
    details: ["Feito à mão, em pequenos lotes", "Produto artesanal: cor e formato podem variar levemente entre lotes"],
    featured: true,
    active: true,
    available: true,
  },
  {
    id: "sabonete-perfume-da-rainha",
    slug: "sabonete-artesanal-perfume-da-rainha",
    name: "Sabonete Artesanal Perfume da Rainha",
    category: "sabonete",
    description:
      "Marcante e elegante. Sabonete artesanal verde-azulado em formato de rosa, com fragrância intensa e presença de perfume. Limpa, higieniza e perfuma.",
    fragrance: "Perfume da Rainha",
    size: "90g",
    price: 24.9,
    images: ["/images/products/sabonete-perfume-da-rainha-1.svg"],
    details: ["Feito à mão, em pequenos lotes", "Produto artesanal: cor e formato podem variar levemente entre lotes"],
    featured: true,
    active: true,
    available: true,
  },
  {
    id: "sabonete-erva-doce",
    slug: "sabonete-artesanal-erva-doce",
    name: "Sabonete Artesanal de Erva Doce",
    category: "sabonete",
    description:
      "Suave e aconchegante. Sabonete artesanal verde-menta em formato de rosa, com aroma delicado de erva-doce, perfeito para o banho da noite. Limpa, higieniza e perfuma sem pesar.",
    fragrance: "Erva Doce",
    size: "90g",
    price: 24.9,
    images: ["/images/products/sabonete-erva-doce-1.svg"],
    details: ["Feito à mão, em pequenos lotes", "Produto artesanal: cor e formato podem variar levemente entre lotes"],
    featured: false,
    active: true,
    available: true,
  },
  {
    id: "sabonete-cereja-e-avela",
    slug: "sabonete-artesanal-cereja-e-avela",
    name: "Sabonete Artesanal de Cereja e Avelã",
    category: "sabonete",
    description:
      "Doce e acolhedor. Sabonete artesanal vermelho, com fragrância quente de cereja e avelã e espuma cremosa. Limpa, higieniza e perfuma, com sensação de pele macia e perfumada depois do banho.",
    fragrance: "Cereja e Avelã",
    size: "90g",
    price: 24.9,
    images: ["/images/products/sabonete-cereja-e-avela-1.svg"],
    details: ["Feito à mão, em pequenos lotes", "Produto artesanal: cor e formato podem variar levemente entre lotes"],
    featured: true,
    active: true,
    available: true,
  },
  {
    id: "sabonete-flor-de-cerejeira",
    slug: "sabonete-artesanal-flor-de-cerejeira",
    name: "Sabonete Artesanal Flor de Cerejeira",
    category: "sabonete",
    description:
      "Delicado e romântico. Sabonete artesanal oval rosa-claro, com relevo ornamental e fragrância floral suave. Limpa, higieniza e perfuma.",
    fragrance: "Flor de Cerejeira",
    size: "90g",
    price: 24.9,
    images: ["/images/products/sabonete-flor-de-cerejeira-1.svg"],
    details: ["Feito à mão, em pequenos lotes", "Produto artesanal: cor e formato podem variar levemente entre lotes"],
    featured: false,
    active: true,
    available: true,
  },
  {
    id: "kit-3-sabonetes",
    slug: "kit-3-sabonetes-artesanais",
    name: "Kit com 3 Sabonetes Artesanais",
    category: "kit",
    description:
      "Três sabonetes artesanais de 90g nas fragrâncias que você escolher: Alecrim, Perfume da Rainha, Erva Doce, Cereja e Avelã ou Flor de Cerejeira. Feitos à mão, em pequenos lotes, prontos para presentear ou montar seu ritual de banho.",
    fragrance: null,
    size: "3 × 90g",
    price: 49.9,
    images: ["/images/products/kit-3-sabonetes-1.svg"],
    details: ["Escolha as 3 fragrâncias no WhatsApp", "Produto artesanal: cor e formato podem variar levemente entre lotes"],
    featured: true,
    active: true,
    available: true,
  },

  // ---------- NOVOS PRODUTOS: adicione abaixo ----------
  // {
  //   id: "produto-001",
  //   slug: "nome-do-produto",
  //   name: "Nome do produto",
  //   category: "home-spray", // home-spray | difusor | vela | sabonete | kit
  //   description: "Descrição do produto",
  //   fragrance: "Fragrância",
  //   size: "250ml",
  //   price: null,            // ou 49.9
  //   images: ["/images/products/nome-do-produto-1.jpg"],
  //   details: ["Informação adicional opcional"],
  //   featured: true,
  //   active: true,
  //   available: true,
  // },
];

/** Produtos visíveis no site (ativos e, se configurado, sem os exemplos). */
export const products: Product[] = catalog.filter(
  (p) => p.active && (SHOW_DEMO_PRODUCTS || !p.demo),
);

export const featuredProducts = (): Product[] => products.filter((p) => p.featured);

export const productBySlug = (slug: string): Product | undefined =>
  products.find((p) => p.slug === slug);

export const relatedProducts = (product: Product, limit = 4): Product[] => {
  const same = products.filter((p) => p.id !== product.id && p.category === product.category);
  const others = products.filter((p) => p.id !== product.id && p.category !== product.category);
  return [...same, ...others].slice(0, limit);
};

export const hasPrices = (): boolean => products.some((p) => p.price !== null);
export const fragrances = (): string[] =>
  [...new Set(products.map((p) => p.fragrance).filter((f): f is string => !!f))].sort((a, b) =>
    a.localeCompare(b, "pt-BR"),
  );
