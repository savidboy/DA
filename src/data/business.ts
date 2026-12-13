export const domain = "https://dulcearomamedellin.vercel.app";
export const phone = "573148325657";
export const displayPhone = phone
  .slice(-10)
  .replace(/(\d{3})(\d{3})(\d{4})/, "$1 $2 $3");
export const facebook =
  "https://www.facebook.com/profile.php?id=61593890547009";
export const payments = [
  "Nequi",
  "Daviplata",
  "Bancolombia",
  "Transferencia bancaria",
];
export function wa(text?: string) {
  return (
    `https://wa.me/${phone}` + (text ? "?text=" + encodeURIComponent(text) : "")
  );
}
export const florist = {
  "@context": "https://schema.org",
  "@type": "Florist",
  "@id": `${domain}/#floristeria`,
  name: "Dulce Aroma Floristería",
  alternateName: "Dulce Aroma Medellín",
  slogan: "Arreglos florales hechos a mano",
  description:
    "Floristería en Medellín especializada en arreglos florales únicos y personalizados: ramos de rosas, cajas florales, ramos de novia y combos con peluche, chocolates o globos. Entrega a domicilio en Medellín y el Valle de Aburrá, coordinada por WhatsApp.",
  url: `${domain}/`,
  image: [
    `${domain}/assets/img/products/arreglo-colorido-01.webp`,
    `${domain}/assets/img/products/combo-panda-01.webp`,
    `${domain}/assets/img/products/ramo-orquideas-rosas-01.webp`,
  ],
  logo: `${domain}/assets/img/branding/logo.webp`,
  telephone: `+${phone}`,
  priceRange: "$$",
  currenciesAccepted: "COP",
  paymentAccepted: payments.join(", "),
  knowsLanguage: ["es-CO"],
  knowsAbout: [
    "Arreglos florales",
    "Ramos de rosas",
    "Cajas florales",
    "Ramos de novia",
    "Desayunos sorpresa",
    "Combos con peluche y chocolates",
    "Flores para cumpleaños y aniversarios",
  ],
  areaServed: [
    {
      "@type": "City",
      name: "Medellín",
    },
    {
      "@type": "City",
      name: "Envigado",
    },
    {
      "@type": "City",
      name: "Sabaneta",
    },
    {
      "@type": "City",
      name: "Itagüí",
    },
    {
      "@type": "City",
      name: "Bello",
    },
    {
      "@type": "City",
      name: "La Estrella",
    },
    {
      "@type": "AdministrativeArea",
      name: "El Poblado, Medellín",
    },
    {
      "@type": "AdministrativeArea",
      name: "Laureles, Medellín",
    },
    {
      "@type": "AdministrativeArea",
      name: "Belén, Medellín",
    },
  ],
  sameAs: [facebook],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: `+${phone}`,
    contactType: "customer service",
    areaServed: "CO",
    availableLanguage: ["es"],
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Arreglos florales a domicilio en Medellín",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Product",
          name: "Ramos de temporada",
          description:
            "Ramos de rosas, gerberas, claveles y flores tropicales armados a mano.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Product",
          name: "Cajas florales",
          description:
            "Arreglos en caja o florero con moño y tarjeta personalizada.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Product",
          name: "Combos con detalle",
          description: "Flores con peluche, chocolates, vino o globos.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Product",
          name: "Ramos de novia",
          description: "Bouquets y ramos cascada para bodas y matrimonios.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Product",
          name: "Desayuno sorpresa",
          description:
            "Desayuno a domicilio acompañado de flor y jugo natural.",
        },
      },
    ],
  },
};
