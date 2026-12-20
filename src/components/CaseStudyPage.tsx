import { ArrowLeft } from "lucide-react";
import type { Language } from "../data/translations";
import { translations } from "../data/translations";
import { projects, type Project } from "../data/Work";
import { workTranslations } from "../data/workTranslations";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";

const DRITE_GUIDE_IMAGES = {
  home: "/drite/drite0.jpeg",
  explore: "/drite/drite1.jpeg",
  saved: "/drite/drite2.jpeg",
  account: "/drite/drite3.jpeg",
  map: "/drite/drite4.jpeg",
};

const SOCIAL_MEDIA_ACCOUNTS = [
  {
    handle: "@petroliumz",
    focus: "Supercar culture",
    description: "A high-performance car page built around rare vehicles, design, and automotive culture.",
    image: "/social/petro.jpeg",
  },
  {
    handle: "@motoriunz",
    focus: "Motorcycle culture",
    description: "A motorcycle-focused page for riders and enthusiasts who follow machines, builds, and road culture.",
    image: "/social/moto.jpeg",
  },
  {
    handle: "@driteguide",
    focus: "Travel discovery",
    description: "The social presence for Dritë Guide, sharing Albania through practical travel ideas and local discoveries.",
    image: "/social/drite.jpeg",
  },
  {
    handle: "@pureballers23",
    focus: "Football community",
    description: "A football page built around current conversation, match culture, and the game people follow every day.",
    image: "/social/pure.jpeg",
  },
];

type CaseStudyPageProps = {
  projectSlug: string;
  language: Language;
  onLanguageChange: (language: Language) => void;
};

export function CaseStudyPage({ projectSlug, language, onLanguageChange }: CaseStudyPageProps) {
  const copy = translations[language];
  const workCopy = workTranslations[language];
  const project = projects.find((item) => item.slug === projectSlug);

  if (!project) return null;

  if (project.slug === "social-media-management") {
    return <SocialMediaCaseStudy project={project} language={language} onLanguageChange={onLanguageChange} />;
  }

  if (project.slug === "superstore-sales-dashboard") {
    return <SuperstoreCaseStudy project={project} language={language} onLanguageChange={onLanguageChange} />;
  }

  if (project.slug === "ski-rent-forest") {
    return <SkiRentForestCaseStudy project={project} language={language} onLanguageChange={onLanguageChange} />;
  }

  return (
    <>
      <Navbar
        language={language}
        onLanguageChange={onLanguageChange}
        copy={{
          nav: copy.nav,
          common: {
            language: copy.common.language,
            menu: copy.common.menu,
            closeMenu: copy.common.closeMenu,
          },
        }}
      />

      <main className="case-study-page">
        <header className="case-study-hero">
          <div className="case-study-hero__inner">
            <div className="case-study-hero__header-row">
              <a href="/our-work" className="case-study-back-link">
                <ArrowLeft size={18} aria-hidden="true" />
                {workCopy.backToWork}
              </a>
            </div>

            <div className="case-study-hero__content">
              <div className="case-study-hero__intro">
                <h1>{workCopy.projects[project.slug].name}</h1>
                <p className="case-study-subtitle">{workCopy.projects[project.slug].tagline}</p>
                {workCopy.drite.description.map((text) => (
                  <p className="case-study-description" key={text}>{text}</p>
                ))}
              </div>

              <div className="case-study-hero__visual">
                <img src={project.heroImage ?? DRITE_GUIDE_IMAGES.home} alt={workCopy.drite.imageAlts[0]} />
              </div>
            </div>
          </div>
        </header>

        <section className="case-study-section case-study-section--intro">
          <div className="case-study-section__inner case-study-overview">
            {workCopy.drite.overview.map((text) => <p key={text}>{text}</p>)}
          </div>
        </section>

        <section className="case-study-story">
          <div className="case-study-story__row">
            <div className="case-study-story__copy">
              <p className="section-kicker">{workCopy.drite.discoverKicker}</p>
              <h2>{workCopy.drite.discoverTitle}</h2>
              {workCopy.drite.discover.map((text) => <p key={text}>{text}</p>)}
            </div>
            <div className="case-study-story__media">
              <img src={DRITE_GUIDE_IMAGES.explore} alt={workCopy.drite.imageAlts[1]} />
            </div>
          </div>

          <div className="case-study-story__row case-study-story__row--reverse">
            <div className="case-study-story__copy">
              <p className="section-kicker">{workCopy.drite.navigateKicker}</p>
              <h2>{workCopy.drite.navigateTitle}</h2>
              {workCopy.drite.navigate.map((text) => <p key={text}>{text}</p>)}
            </div>
            <div className="case-study-story__media">
              <img src={DRITE_GUIDE_IMAGES.map} alt={workCopy.drite.imageAlts[2]} />
            </div>
          </div>

          <div className="case-study-story__collage">
            <div className="case-study-story__device-pair">
              <div className="case-study-story__media case-study-story__media--small">
                <img src={DRITE_GUIDE_IMAGES.saved} alt={workCopy.drite.imageAlts[3]} />
              </div>
              <div className="case-study-story__media case-study-story__media--small">
                <img src={DRITE_GUIDE_IMAGES.account} alt={workCopy.drite.imageAlts[4]} />
              </div>
            </div>
            <div className="case-study-story__copy case-study-story__copy--stacked">
              <p className="section-kicker">{workCopy.drite.returnKicker}</p>
              <h2>{workCopy.drite.returnTitle}</h2>
              {workCopy.drite.returnCopy.map((text) => <p key={text}>{text}</p>)}
            </div>
          </div>
        </section>

        <nav className="case-study-footer" aria-label={workCopy.navAria}>
          <a href="/our-work" className="case-study-nav case-study-nav--back">
            <ArrowLeft size={18} aria-hidden="true" />
            {workCopy.backToWork}
          </a>
        </nav>
      </main>

      <Footer copy={copy} />
    </>
  );
}

type SkiRentForestCaseStudyProps = {
  project: Project;
  language: Language;
  onLanguageChange: (language: Language) => void;
};

function SkiRentForestCaseStudy({ project, language, onLanguageChange }: SkiRentForestCaseStudyProps) {
  const copy = translations[language];
  const workCopy = workTranslations[language];
  const projectCopy = workCopy.projects[project.slug];

  return (
    <>
      <Navbar
        language={language}
        onLanguageChange={onLanguageChange}
        copy={{
          nav: copy.nav,
          common: {
            language: copy.common.language,
            menu: copy.common.menu,
            closeMenu: copy.common.closeMenu,
          },
        }}
      />

      <main className="case-study-page ski-rent-forest-case-study">
        <header className="case-study-hero">
          <div className="case-study-hero__inner">
            <div className="case-study-hero__header-row">
              <a href="/our-work" className="case-study-back-link">
                <ArrowLeft size={18} aria-hidden="true" />
                {workCopy.backToWork}
              </a>
            </div>

            <div className="case-study-hero__content">
              <div className="case-study-hero__intro">
                <p className="case-study-eyebrow">{projectCopy.category}</p>
                <h1>{projectCopy.name}</h1>
                <p className="case-study-subtitle">{projectCopy.tagline}</p>
                <p className="case-study-description">{workCopy.ski.intro}</p>
              </div>

              <div className="case-study-hero__visual">
                <img src={project.heroImage} alt={workCopy.ski.heroAlt} />
              </div>
            </div>
          </div>
        </header>

        <section className="case-study-section case-study-section--intro">
          <div className="case-study-section__inner case-study-section__inner--narrow">
            <p className="section-kicker">{workCopy.ski.websiteKicker}</p>
            <h2>{workCopy.ski.websiteTitle}</h2>
            {workCopy.ski.website.map((text) => <p key={text}>{text}</p>)}

            <figure className="ski-rent-forest-rental-section">
              <img
                src="/ski-rent-forest-rental-section.png"
                alt={workCopy.ski.rentalAlt}
              />
            </figure>

            <div className="case-study-links">
              <a
                className="case-study-button case-study-button--primary"
                href={project.url}
                target="_blank"
                rel="noreferrer"
              >
                {workCopy.visitWebsite}
              </a>
            </div>
          </div>
        </section>

        <section className="case-study-section">
          <div className="case-study-section__inner case-study-section__inner--narrow">
            <p className="section-kicker">{workCopy.ski.builtKicker}</p>
            <h2>{workCopy.ski.builtTitle}</h2>
            {workCopy.ski.built.map((text) => <p key={text}>{text}</p>)}
          </div>
        </section>

        <nav className="case-study-footer" aria-label={workCopy.navAria}>
          <a href="/our-work" className="case-study-nav case-study-nav--back">
            <ArrowLeft size={18} aria-hidden="true" />
            {workCopy.backToWork}
          </a>
        </nav>
      </main>

      <Footer copy={copy} />
    </>
  );
}

const SUPERSTORE_GALLERY = [
  {
    image: "/data-solutions/superstore-dashboard.png",
    alt: "Power BI Superstore dashboard with summary metrics, state profit chart, customer table, and map",
    caption: "The overview combines headline KPIs, state-level profit, customer details, and geographic distribution.",
  },
  {
    image: "/data-solutions/superstore-state-filter.png",
    alt: "Power BI dashboard with the State filter expanded",
    caption: "The State slicer exposes sales by state and can be used alongside Region and Category filters.",
  },
  {
    image: "/data-solutions/superstore-customer-filter.png",
    alt: "Power BI dashboard filtered to customer John Murray",
    caption: "Filtering to John Murray updates the cards, profit chart, customer records, and map together.",
  },
];

type SuperstoreCaseStudyProps = {
  project: Project;
  language: Language;
  onLanguageChange: (language: Language) => void;
};

function SuperstoreCaseStudy({ project, language, onLanguageChange }: SuperstoreCaseStudyProps) {
  const copy = translations[language];
  const workCopy = workTranslations[language];
  const projectCopy = workCopy.projects[project.slug];

  return (
    <>
      <Navbar
        language={language}
        onLanguageChange={onLanguageChange}
        copy={{
          nav: copy.nav,
          common: {
            language: copy.common.language,
            menu: copy.common.menu,
            closeMenu: copy.common.closeMenu,
          },
        }}
      />

      <main className="case-study-page superstore-case-study">
        <header className="superstore-case-study__hero">
          <a href="/our-work" className="case-study-back-link">
            <ArrowLeft size={18} aria-hidden="true" />
            {workCopy.backToWork}
          </a>
          <p className="section-kicker">{projectCopy.category}</p>
          <h1>{projectCopy.name}</h1>
          <p className="superstore-case-study__tagline">{projectCopy.tagline}</p>
          <p className="superstore-case-study__intro">{workCopy.superstore.intro}</p>
        </header>

        <section className="superstore-case-study__overview">
          <div>
            <p className="section-kicker">{workCopy.superstore.overviewKicker}</p>
            <h2>{workCopy.superstore.overviewTitle}</h2>
          </div>
          <div className="superstore-case-study__metrics" aria-label={workCopy.superstore.metricsAria}>
            <div><span>{workCopy.superstore.metricLabels[0]}</span><strong>$286.40K</strong></div>
            <div><span>{workCopy.superstore.metricLabels[1]}</span><strong>$2.30M</strong></div>
            <div><span>{workCopy.superstore.metricLabels[2]}</span><strong>1.6K</strong></div>
          </div>
          <p>{workCopy.superstore.overview}</p>
        </section>

        <section className="superstore-case-study__gallery" aria-label={workCopy.superstore.galleryAria}>
          {SUPERSTORE_GALLERY.map((item, index) => (
            <figure key={item.image}>
              <img src={item.image} alt={workCopy.superstore.gallery[index].alt} />
              <figcaption>{workCopy.superstore.gallery[index].caption}</figcaption>
            </figure>
          ))}
        </section>

        <section className="superstore-case-study__details">
          <article>
            <p className="section-kicker">{workCopy.superstore.filtersKicker}</p>
            <h2>{workCopy.superstore.filtersTitle}</h2>
            <p>{workCopy.superstore.filters}</p>
          </article>
          <article>
            <p className="section-kicker">{workCopy.superstore.customerKicker}</p>
            <h2>{workCopy.superstore.customerTitle}</h2>
            <p>{workCopy.superstore.customer}</p>
          </article>
        </section>

        <section className="superstore-case-study__source">
          <p className="section-kicker">{workCopy.superstore.sourceKicker}</p>
          <h2>{workCopy.superstore.sourceTitle}</h2>
          <p>{workCopy.superstore.source}</p>
        </section>

        <nav className="case-study-footer" aria-label={workCopy.navAria}>
          <a href="/our-work" className="case-study-nav case-study-nav--back">
            <ArrowLeft size={18} aria-hidden="true" />
            {workCopy.backToWork}
          </a>
        </nav>
      </main>

      <Footer copy={copy} />
    </>
  );
}

type SocialMediaCaseStudyProps = {
  project: Project;
  language: Language;
  onLanguageChange: (language: Language) => void;
};

function SocialMediaCaseStudy({ project, language, onLanguageChange }: SocialMediaCaseStudyProps) {
  const copy = translations[language];
  const workCopy = workTranslations[language];
  const projectCopy = workCopy.projects[project.slug];

  return (
    <>
      <Navbar
        language={language}
        onLanguageChange={onLanguageChange}
        copy={{
          nav: copy.nav,
          common: {
            language: copy.common.language,
            menu: copy.common.menu,
            closeMenu: copy.common.closeMenu,
          },
        }}
      />

      <main className="social-case-study">
        <header className="social-case-study__hero">
          <div className="case-study-hero__header-row">
            <a href="/our-work" className="case-study-back-link">
              <ArrowLeft size={18} aria-hidden="true" />
              {workCopy.backToWork}
            </a>
          </div>

          <div className="social-case-study__hero-grid">
            <div>
              <h1>{projectCopy.name}</h1>
              <p className="social-case-study__tagline">{projectCopy.tagline}</p>
              {workCopy.social.descriptions.map((text) => (
                <p className="social-case-study__description" key={text}>{text}</p>
              ))}
            </div>

            <div className="social-case-study__gallery" aria-label={workCopy.social.galleryAria}>
              {SOCIAL_MEDIA_ACCOUNTS.map((account) => (
                <figure key={account.handle}>
                  <img src={account.image} alt={`${account.handle} ${workCopy.social.profileAlt}`} />
                </figure>
              ))}
            </div>
          </div>
        </header>

        <section className="social-case-study__section social-case-study__section--intro">
          {workCopy.social.intro.map((text) => <p key={text}>{text}</p>)}
        </section>

        <section className="social-case-study__section social-case-study__section--accounts">
          <div className="social-case-study__section-heading">
            <h2>{workCopy.social.heading}</h2>
            <p>{workCopy.social.headingIntro}</p>
          </div>

          <div className="social-case-study__account-list">
            {SOCIAL_MEDIA_ACCOUNTS.map((account, index) => (
              <article key={account.handle} className="social-case-study__account">
                <span>{workCopy.social.accounts[index].focus}</span>
                <h3>{account.handle}</h3>
                <p>{workCopy.social.accounts[index].description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="social-case-study__section social-case-study__section--closing">
          <h2>{workCopy.social.closingTitle}</h2>
          <p>{workCopy.social.closing}</p>
        </section>

        <nav className="case-study-footer" aria-label={workCopy.navAria}>
          <a href="/our-work" className="case-study-nav case-study-nav--back">
            <ArrowLeft size={18} aria-hidden="true" />
            {workCopy.backToWork}
          </a>
        </nav>
      </main>

      <Footer copy={copy} />
    </>
  );
}
