import type { ReactElement } from "react";
import App from "./App";
import { portfolio, site } from "./content/siteContent";
import { cityPages, findCity, findProject, findService, homeSeo, projectPages, seoConfig, servicePages } from "./content/seoPages";
import { CitiesIndex, CityView, NotFound, ProjectsIndex, ProjectView, ServicesIndex, ServiceView } from "./pages/InnerPages";

export type Head = { title: string; description: string; path: string; image: string; jsonLd: object[]; noindex?: boolean };
export type Route = { element: ReactElement; head: Head };

const abs = (path: string) => `${seoConfig.siteUrl}${path}`;
// Páginas ficam em pasta/index.html: o endereço oficial termina em "/".
const pageUrl = (path: string) => abs(path === "/" ? "/" : `${path.replace(/\/+$/, "")}/`);
const orgId = `${seoConfig.siteUrl}/#organizacao`;

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "GeneralContractor",
  "@id": orgId,
  name: site.brand.name,
  alternateName: "Mandacaru Engenharia",
  url: seoConfig.siteUrl,
  logo: abs(site.brand.logo),
  image: abs(seoConfig.defaultImage),
  description: homeSeo.description,
  telephone: `+${site.contacts.whatsappNumber}`,
  areaServed: [{ "@type": "State", name: "São Paulo" }, ...cityPages.map((city) => ({ "@type": "City", name: city.name }))],
  knowsAbout: servicePages.map((page) => page.name),
  sameAs: [site.contacts.linkedin, site.contacts.instagram],
};

const breadcrumb = (items: Array<[string, string]>) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map(([name, path], index) => ({ "@type": "ListItem", position: index + 1, name, item: pageUrl(path) })),
});

export function staticPaths() {
  return ["/", "/servicos", "/obras", "/regioes", ...servicePages.map((p) => `/servicos/${p.slug}`), ...projectPages.map((p) => `/obras/${p.slug}`), ...cityPages.map((p) => `/regioes/${p.slug}`)];
}

export function resolveRoute(rawPath: string): Route {
  const path = rawPath.replace(/\/index\.html$/, "/").replace(/\/+$/, "") || "/";
  const [, section, slug] = path.split("/");

  if (path === "/") return { element: <App />, head: { ...homeSeo, path: "/", image: seoConfig.defaultImage, jsonLd: [organizationJsonLd, { "@context": "https://schema.org", "@type": "WebSite", name: seoConfig.siteName, url: seoConfig.siteUrl, inLanguage: "pt-BR", publisher: { "@id": orgId } }] } };

  if (section === "servicos" && !slug) return { element: <ServicesIndex />, head: { title: "Serviços de construção e gerenciamento de obras | Mandacaru", description: "Gerenciamento de obras, construção e reforma de galpões, mezaninos, estruturas metálicas, desenvolvimento imobiliário e reforma de lojas em São Paulo.", path: "/servicos", image: seoConfig.defaultImage, jsonLd: [breadcrumb([["Início", "/"], ["Serviços", "/servicos"]])] } };
  if (section === "obras" && !slug) return { element: <ProjectsIndex />, head: { title: "Obras e cases: galpões, condomínios logísticos e lojas | Mandacaru", description: "Portfólio da Mandacaru: galpão de 82.000 m² em Barueri, condomínio logístico de 60.000 m² em Cajamar, obras de varejo em São Paulo e reformas residenciais.", path: "/obras", image: "/media/leo/leo-concluido.jpg", jsonLd: [breadcrumb([["Início", "/"], ["Obras", "/obras"]])] } };
  if (section === "regioes" && !slug) return { element: <CitiesIndex />, head: { title: "Onde atuamos: Grande São Paulo e interior | Mandacaru Engenharia", description: "A Mandacaru atua em obras logísticas, industriais e comerciais na Grande São Paulo e no interior paulista, com obras em Barueri, Cajamar e São Paulo.", path: "/regioes", image: "/media/lpbens/lpbens-aereo-02.jpg", jsonLd: [breadcrumb([["Início", "/"], ["Onde atuamos", "/regioes"]])] } };

  if (section === "servicos") {
    const page = findService(slug);
    if (page) return { element: <ServiceView page={page} />, head: { title: page.title, description: page.description, path: `/servicos/${page.slug}`, image: page.image, jsonLd: [
      { "@context": "https://schema.org", "@type": "Service", name: page.name, serviceType: page.name, description: page.description, provider: { "@id": orgId }, areaServed: { "@type": "State", name: "São Paulo" }, url: pageUrl(`/servicos/${page.slug}`) },
      breadcrumb([["Início", "/"], ["Serviços", "/servicos"], [page.name, `/servicos/${page.slug}`]]),
      ...(page.faqs.length ? [{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: page.faqs.map((faq) => ({ "@type": "Question", name: faq.q, acceptedAnswer: { "@type": "Answer", text: faq.a } })) }] : []),
    ] } };
  }
  if (section === "obras") {
    const page = findProject(slug);
    if (page) {
      const project = portfolio[page.segment].projects[page.projectIndex];
      return { element: <ProjectView page={page} />, head: { title: page.title, description: page.description, path: `/obras/${page.slug}`, image: project.images[0], jsonLd: [breadcrumb([["Início", "/"], ["Obras", "/obras"], [project.name, `/obras/${page.slug}`]])] } };
    }
  }
  if (section === "regioes") {
    const page = findCity(slug);
    if (page) return { element: <CityView page={page} />, head: { title: page.title, description: page.description, path: `/regioes/${page.slug}`, image: seoConfig.defaultImage, jsonLd: [breadcrumb([["Início", "/"], ["Onde atuamos", "/regioes"], [page.name, `/regioes/${page.slug}`]])] } };
  }

  return { element: <NotFound />, head: { title: "Página não encontrada | Mandacaru Engenharia", description: "Página não encontrada.", path: path, image: seoConfig.defaultImage, jsonLd: [], noindex: true } };
}

const esc = (value: string) => value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function renderHead(head: Head) {
  const url = pageUrl(head.path);
  const tags = [
    `<title>${esc(head.title)}</title>`,
    `<meta name="description" content="${esc(head.description)}" />`,
    head.noindex ? `<meta name="robots" content="noindex" />` : `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="pt_BR" />`,
    `<meta property="og:site_name" content="${esc(seoConfig.siteName)}" />`,
    `<meta property="og:title" content="${esc(head.title)}" />`,
    `<meta property="og:description" content="${esc(head.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${abs(head.image)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    ...head.jsonLd.map((data) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`),
  ];
  if (seoConfig.googleSiteVerification) tags.push(`<meta name="google-site-verification" content="${esc(seoConfig.googleSiteVerification)}" />`);
  if (seoConfig.ga4Id) tags.push(`<script async src="https://www.googletagmanager.com/gtag/js?id=${esc(seoConfig.ga4Id)}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${esc(seoConfig.ga4Id)}');</script>`);
  return tags.join("\n    ");
}
