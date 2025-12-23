// Configuração centralizada do site - edite aqui para personalizar

export const siteConfig = {
  // Informações da manicure
  name: "Belle Essence",
  businessName: "Belle Essence",
  tagline: "Transformando unhas com amor 💅",
  
  // WhatsApp - EDITE AQUI seu número
  whatsapp: {
    number: "5511999999999", // Formato: código do país + DDD + número
    message: "Olá! Gostaria de agendar um horário!",
  },
  
  // Redes sociais
  social: {
    instagram: "@BelleEssence",
    instagramUrl: "https://instagram.com/BelleEssence",
  },
  
  // Localização
  location: {
    city: "São Paulo",
    state: "SP",
  },
  
  // Contato
  phone: "(11) 99999-9999",
};

// Função para gerar o link do WhatsApp
export const getWhatsAppLink = (customMessage?: string) => {
  const message = encodeURIComponent(customMessage || siteConfig.whatsapp.message);
  return `https://wa.me/${siteConfig.whatsapp.number}?text=${message}`;
};
