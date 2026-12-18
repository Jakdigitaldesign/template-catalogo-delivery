import type { SiteConfig } from "../types";

export { products } from "./products";

export const siteConfig: SiteConfig = {
  name: "FORNO & BASÍLICO",
  tagline: "Pizzaria Artesanal no Forno a Lenha",
  whatsappNumber: "5541984940848",
  shippingNotice: "Entregas expressas em até 45 minutos no seu bairro",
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
    images: ["/images/hero.webp"],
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
