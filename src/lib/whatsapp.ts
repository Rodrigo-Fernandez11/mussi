import { BRAND } from "../data/brand";

export const buildWhatsAppUrl = (message: string) =>
  `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const WHATSAPP_CATALOG_URL = buildWhatsAppUrl(
  "Hola quiero consultar por el catálogo"
);

export const WHATSAPP_TEMPLATE_URL = buildWhatsAppUrl(
  "Hola quiero consultar por [NOMBRE_DEL_PRODUCTO]"
);


