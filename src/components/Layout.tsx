import { useState, type ReactNode } from "react";
import { site } from "../content/siteContent";
import { cityPages, servicePages } from "../content/seoPages";

export const acessoUrl = "https://mandacaru-obras.vercel.app";
export const whatsappUrl = `https://wa.me/${site.contacts.whatsappNumber}?text=${encodeURIComponent("Olá, gostaria de conhecer melhor os serviços da Mandacaru Engenharia.")}`;

const menuItems: Array<[string, string]> = [["A Mandacaru", "/#empresa"], ["Serviços", "/servicos/"], ["Obras", "/obras/"], ["Onde atuamos", "/regioes/"], ["Artigos", "/#insights"]];

export function SiteHeader({ nav }: { nav?: ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand-button" href="/" aria-label="Ir ao início">
          <img src={site.brand.logo} alt={site.brand.name} />
        </a>
        {nav ?? <nav className="desktop-nav" aria-label="Navegação principal">{menuItems.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</nav>}
        <div className="header-actions">
          <a className="header-access" href={acessoUrl} aria-label="Acesso ao sistema de obras (área restrita)"><span aria-hidden="true">⌂</span> Acesso</a>
          <a className="header-cta" href={whatsappUrl} target="_blank" rel="noreferrer">Fale conosco <span>◌</span></a>
        </div>
        <button className="menu-button" onClick={() => setMobileMenuOpen((current) => !current)} aria-expanded={mobileMenuOpen} aria-label="Abrir menu">{mobileMenuOpen ? "×" : "☰"}</button>
      </div>
      {mobileMenuOpen && <nav className="mobile-nav" aria-label="Navegação móvel">{menuItems.map(([label, href]) => <a className="mobile-link" key={href} href={href} onClick={() => setMobileMenuOpen(false)}>{label}<span>→</span></a>)}<a className="mobile-access" href={acessoUrl}>Acesso ao sistema</a><a href={whatsappUrl} target="_blank" rel="noreferrer">WhatsApp comercial</a></nav>}
    </header>
  );
}

export function SiteFooter() {
  return (
    <>
      <footer>
        <div><img src={site.brand.logo} alt={site.brand.name} /><p>{site.brand.tagline}</p></div>
        <div><small>Serviços</small>{servicePages.map((page) => <a key={page.slug} href={`/servicos/${page.slug}/`}>{page.name}</a>)}</div>
        <div><small>Onde atuamos</small>{cityPages.map((page) => <a key={page.slug} href={`/regioes/${page.slug}/`}>{page.name}</a>)}<a href="/obras/">Obras</a><a className="footer-access" href={acessoUrl}>Acesso restrito</a></div>
        <div><small>Acompanhe</small><div><a href={site.contacts.linkedin} target="_blank" rel="noreferrer">in</a><a href={site.contacts.instagram} target="_blank" rel="noreferrer">ig</a></div></div>
        <p className="footer-note">© 2026 Mandacaru Engenharia Construtiva <span>Prazo, custo, qualidade e segurança.</span></p>
      </footer>
      <a className="whatsapp-float" href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="Falar com a Mandacaru pelo WhatsApp">◌</a>
    </>
  );
}

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="site-shell">
      <SiteHeader />
      <main className="inner-page">{children}</main>
      <SiteFooter />
    </div>
  );
}

export function Breadcrumbs({ items }: { items: Array<[string, string | null]> }) {
  return <nav className="breadcrumbs" aria-label="Você está em">{items.map(([label, href], index) => <span key={label}>{index > 0 && <i>/</i>}{href ? <a href={href}>{label}</a> : <b>{label}</b>}</span>)}</nav>;
}

export function ContactBlock({ title = "Vamos conversar sobre sua próxima obra?" }: { title?: string }) {
  return <section className="content-section contact-section"><div><p className="eyebrow">Contato comercial</p><h2>{title}</h2></div><a href={whatsappUrl} target="_blank" rel="noreferrer"><span><small>WhatsApp comercial</small><strong>{site.contacts.whatsappLabel}</strong></span><b>◌</b></a></section>;
}
