import { useEffect, type ReactNode } from 'react';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import ScrollToTop from '../components/ScrollToTop';
import {
  PRIVACY_DESCRIPTION,
  PRIVACY_INTRO,
  PRIVACY_SECTIONS,
  PRIVACY_TITLE,
  PRIVACY_UPDATED,
  splitLinks,
} from '../content/privacyPolicy.js';

// Keep this markup in step with scripts/prerender-privacy.mjs, which writes the
// same structure into dist/privacy/index.html so the page has real text before JS runs.

type Block =
  | { type: 'p'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'list'; items: string[] };

type Section = { id: string; title: string; blocks: Block[] };

const sections = PRIVACY_SECTIONS as Section[];

const Rich = ({ text }: { text: string }) => (
  <>
    {(splitLinks(text) as { text: string; href?: string }[]).map((seg, i) => {
      if (!seg.href) return seg.text;
      const external = seg.href.startsWith('http');
      return (
        <a
          key={i}
          href={seg.href}
          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          {seg.text}
        </a>
      );
    })}
  </>
);

const renderBlock = (block: Block, key: number): ReactNode => {
  if (block.type === 'h3') return <h3 key={key}><Rich text={block.text} /></h3>;
  if (block.type === 'list') {
    return (
      <ul key={key}>
        {block.items.map((item, i) => <li key={i}><Rich text={item} /></li>)}
      </ul>
    );
  }
  return <p key={key}><Rich text={block.text} /></p>;
};

const Privacy = () => {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = `${PRIVACY_TITLE} | DriverWatch`;
    const meta = document.querySelector('meta[name="description"]');
    const prevDesc = meta?.getAttribute('content') ?? null;
    meta?.setAttribute('content', PRIVACY_DESCRIPTION);
    return () => {
      document.title = prevTitle;
      if (meta && prevDesc !== null) meta.setAttribute('content', prevDesc);
    };
  }, []);

  return (
    <div className="page">
      <Nav />
      <main className="legal">
        <header className="legal__head">
          <div className="container">
            <h1 className="legal__title">{PRIVACY_TITLE}</h1>
            <p className="legal__updated">Last updated {PRIVACY_UPDATED}</p>
          </div>
        </header>

        <div className="container legal__layout">
          <nav className="legal__toc" aria-label="On this page">
            <p className="legal__toc-head">On this page</p>
            <ul>
              {sections.map((s) => (
                <li key={s.id}><a href={`#${s.id}`}>{s.title}</a></li>
              ))}
            </ul>
          </nav>

          <article className="legal__body">
            {PRIVACY_INTRO.map((t, i) => (
              <p key={i} className="legal__intro"><Rich text={t} /></p>
            ))}
            {sections.map((s) => (
              <section key={s.id} id={s.id} className="legal__section">
                <h2>{s.title}</h2>
                {s.blocks.map(renderBlock)}
              </section>
            ))}
          </article>
        </div>
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default Privacy;
