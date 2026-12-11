import type { SiteConfig } from "../types";

export { products } from "./products";

export const siteConfig: SiteConfig = {
  name: "FORNO & BASÍLICO",
  tagline: "Pizzaria Artesanal no Forno a Lenha",
  whatsappNumber: "5541984940848",
  shippingNotice: "Entregas expressas em até 45 minutos no seu bairro",
  // Mantido caso types/index.ts exija; as cores reais vêm do src/styles/global.css
  theme: {
    primary: "#C5A880",
    primaryHover: "#B09166",
    accent: "#E8DEC8",
    accentText: "#171615",
    dark: "#171615",
    surface: "#F7F5F0",
  },
  paymentMethods: ["pix", "credit_card", "debit_card", "money"],
  trustBadges: [
    {
      title: "Entrega Rápida",
      description: "Embalagem térmica exclusiva",
      icon: "clock",
    },
    {
      title: "Forno a Lenha",
      description: "Massa artesanal italiana",
      icon: "sparkles",
    },
  ],
  banner: {
    badge: "Forno a Lenha 🔥",
    title: "Massa fermentada 48h com ingredientes importados.",
    description:
      "Escolha seus sabores favoritos e faça seu pedido direto na cozinha.",
    images: ["/images/banner.jpg"],
    autoplayInterval: 4500,
  },
  contact: {
    address: "Av. Paulista, 1500 - Bela Vista, São Paulo - SP",
    businessHours: "Terça a Domingo: 18h às 23h30",
    email: "contato@fornobasilico.com.br",
    cnpj: "00.123.456/0001-78",
  },
  socials: {
    instagram: "https://instagram.com/fornobasilico",
    facebook: "https://facebook.com/fornobasilico",
  },
  businessHours: {
    enabled: false,
  },
};
