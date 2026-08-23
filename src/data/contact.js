// Central place for every contact detail used across the site.
// Update here and it propagates everywhere (navbar, footer, contact page, buttons).

export const WHATSAPP_NUMBER = "919489453399"; // country code + number, no symbols
export const WHATSAPP_MESSAGE = "Hey! I need a website.";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_MESSAGE
)}`;

export const WHATSAPP_DISPLAY = "+91 94894 53399";

export const EMAIL = "ngabinaya1928@gmail.com";
export const EMAIL_URL = `mailto:${EMAIL}`;

export const INSTAGRAM_URL =
  "https://www.instagram.com/lets_grow213?igsi=ZjVqbW05d2t2NHJs";
export const LINKEDIN_URL =
  "https://www.linkedin.com/in/abinaya-n-g-b8266837b/";

export const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Projects", to: "/projects" },
  { label: "Contact", to: "/contact" },
];
