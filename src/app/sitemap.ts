import { BRAND } from "../data/brand";

export default function sitemap() {
  const routes = ["/", "/catalogo", "/como-comprar", "/nosotros", "/faq"];

  return routes.map((route) => ({
    url: `${BRAND.url}${route}`,
    lastModified: new Date(),
  }));
}


