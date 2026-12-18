import { portfolio } from "../content/siteContent";
import { cityPages, findCity, findProject, findService, projectPages, servicePages, type CityPage, type ProjectPage, type ServicePage } from "../content/seoPages";
import { Breadcrumbs, ContactBlock, PageShell } from "../components/Layout";

const projectOf = (page: ProjectPage) => portfolio[page.segment].projects[page.projectIndex];

function ProjectCard({ page }: { page: ProjectPage }) {
  const project = projectOf(page);
  return <a className="case-card" href={`/obras/${page.slug}/`}><img src={project.images[0]} alt={project.name} loading="lazy" /><div><span>{project.eyebrow}</span><h3>{project.name}</h3><p>{project.detail}</p><em className="more-link">Ver case →</em></div></a>;
}

function ServiceLinks({ slugs }: { slugs: string[] }) {
  return <div className="link-grid">{slugs.map(findService).filter(Boolean).map((page) => <a key={page!.slug} href={`/servicos/${page!.slug}/`}><h3>{page!.name}</h3><p>{page!.intro}</p><em className="more-link">Saiba mais →</em></a>)}</div>;
}

function Faqs({ faqs }: { faqs: ServicePage["faqs"] }) {
  if (!faqs.length) return null;
  return <section className="content-section faq-section"><p className="eyebrow">Perguntas frequentes</p><div>{faqs.map((faq) => <details key={faq.q}><summary>{faq.q}</summary><p>{faq.a}</p></details>)}</div></section>;
}

function PageHero({ eyebrow, h1, intro, image, crumbs }: { eyebrow: string; h1: string; intro: string; image: string; crumbs: Array<[string, string | null]> }) {
  return <section className="page-hero"><div className="page-hero-copy"><Breadcrumbs items={crumbs} /><p className="eyebrow">{eyebrow}</p><h1>{h1}</h1><p className="lead">{intro}</p></div><div className="page-hero-image"><img src={image} alt={h1} /></div></section>;
}

export function ServiceView({ page }: { page: ServicePage }) {
  const related = page.relatedProjects.map(findProject).filter(Boolean) as ProjectPage[];
  return (
    <PageShell>
      <PageHero eyebrow="Serviço" h1={page.h1} intro={page.intro} image={page.image} crumbs={[["Início", "/"], ["Serviços", "/servicos/"], [page.name, null]]} />
      <section className="content-section detail-section"><div className="detail-grid">{page.sections.map((section) => <article key={section.title}><h2>{section.title}</h2><p>{section.text}</p></article>)}</div><aside><p className="eyebrow">O que você recebe</p><ul>{page.deliverables.map((item) => <li key={item}>{item}</li>)}</ul></aside></section>
      {related.length > 0 && <section className="content-section cases-section"><p className="eyebrow">Obras relacionadas</p><div className="case-grid">{related.map((project) => <ProjectCard key={project.slug} page={project} />)}</div></section>}
      <Faqs faqs={page.faqs} />
      <ContactBlock title={`Precisa de ${page.name.toLowerCase()}?`} />
    </PageShell>
  );
}

export function ProjectView({ page }: { page: ProjectPage }) {
  const project = projectOf(page);
  const city = page.city ? findCity(page.city) : undefined;
  return (
    <PageShell>
      <PageHero eyebrow={project.eyebrow} h1={page.h1} intro={page.body[0]} image={project.images[0]} crumbs={[["Início", "/"], ["Obras", "/obras/"], [project.name, null]]} />
      <section className="content-section detail-section"><div><div className="project-facts">{project.facts.map((fact) => <div key={fact.label}><small>{fact.label}</small><strong>{fact.value}</strong></div>)}</div>{page.body.slice(1).map((text) => <p className="body-text" key={text}>{text}</p>)}{city && <p className="body-text">Veja também as <a href={`/regioes/${city.slug}/`}>obras da Mandacaru em {city.name}</a>.</p>}</div></section>
      <section className="content-section gallery-section"><div className="photo-grid">{project.images.map((image, index) => <img key={image} src={image} alt={`${project.name} — foto ${index + 1}`} loading="lazy" />)}</div></section>
      <section className="content-section cases-section"><p className="eyebrow">Serviços nesta obra</p><ServiceLinks slugs={page.services} /></section>
      <ContactBlock />
    </PageShell>
  );
}

export function CityView({ page }: { page: CityPage }) {
  const projects = page.projects.map(findProject).filter(Boolean) as ProjectPage[];
  const image = projects[0] ? projectOf(projects[0]).images[0] : "/media/lpbens/lpbens-vista-geral.webp";
  return (
    <PageShell>
      <PageHero eyebrow={`Onde atuamos · ${page.name}`} h1={page.h1} intro={page.intro} image={image} crumbs={[["Início", "/"], ["Onde atuamos", "/regioes/"], [page.name, null]]} />
      <section className="content-section cases-section"><p className="eyebrow">Obras em {page.name}</p><p className="body-text">{page.context}</p><div className="case-grid">{projects.map((project) => <ProjectCard key={project.slug} page={project} />)}</div></section>
      <section className="content-section cases-section"><p className="eyebrow">Serviços em {page.name}</p><ServiceLinks slugs={page.services} /></section>
      <ContactBlock title={`Tem uma obra em ${page.name}?`} />
    </PageShell>
  );
}

export function ServicesIndex() {
  return <PageShell><PageHero eyebrow="Serviços" h1="Serviços de engenharia e gestão de obras" intro="Da viabilidade à entrega: construção, reforma e gerenciamento de obras logísticas, industriais, comerciais e corporativas." image="/media/leo/leo-vista-geral.webp" crumbs={[["Início", "/"], ["Serviços", null]]} /><section className="content-section cases-section"><ServiceLinks slugs={servicePages.map((page) => page.slug)} /></section><ContactBlock /></PageShell>;
}

export function ProjectsIndex() {
  return <PageShell><PageHero eyebrow="Portfólio" h1="Obras da Mandacaru" intro="Galpões logísticos, condomínios industriais, lojas e residências conduzidos com gestão de ponta a ponta." image="/media/leo/leo-concluido.jpg" crumbs={[["Início", "/"], ["Obras", null]]} /><section className="content-section cases-section"><div className="case-grid">{projectPages.map((page) => <ProjectCard key={page.slug} page={page} />)}</div></section><ContactBlock /></PageShell>;
}

export function CitiesIndex() {
  return <PageShell><PageHero eyebrow="Onde atuamos" h1="Onde a Mandacaru atua" intro="Grande São Paulo e interior paulista, com obras entregues em Barueri, Cajamar e na capital." image="/media/lpbens/lpbens-aereo-02.jpg" crumbs={[["Início", "/"], ["Onde atuamos", null]]} /><section className="content-section cases-section"><div className="link-grid">{cityPages.map((page) => <a key={page.slug} href={`/regioes/${page.slug}/`}><h3>{page.name}</h3><p>{page.context}</p><em className="more-link">Ver obras e serviços →</em></a>)}</div></section><ContactBlock /></PageShell>;
}

export function NotFound() {
  return <PageShell><section className="content-section"><p className="eyebrow">Página não encontrada</p><h1>Esta página não existe.</h1><p className="body-text"><a href="/">Voltar ao início</a> · <a href="/servicos/">Serviços</a> · <a href="/obras/">Obras</a></p></section></PageShell>;
}
