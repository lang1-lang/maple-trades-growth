export function siteUrl() {
  return process.env.NEXT_PUBLIC_SITE_URL ?? "";
}

export const siteConfig = {
  name: "Maple Grounds Co.",
  phone: "(905) 555-0234",
  phoneHref: "tel:+19055550234",
  email: "hello@maplegrounds.ca",
  city: "Newmarket",
  region: "York Region, ON",
  tagline:
    "Professional landscaping for homeowners who care about curb appeal.",
  founded: "2012",
};
