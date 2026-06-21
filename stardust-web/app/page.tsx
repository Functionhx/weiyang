import Link from "next/link";
import Starfield from "@/components/Starfield";
import {
  hero,
  nav,
  featuresSection,
  bigFeatures,
  smallFeatures,
  scenariosSection,
  scenarios,
  pricingSection,
  pricing,
  startSection,
  steps,
  cta,
} from "@/lib/content";

export default function Landing() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Nav */}
      <header className="sticky top-0 z-20 border-b border-[var(--border-soft)] bg-[var(--warm-white)]/80 backdrop-blur-md">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="font-serif text-xl font-semibold gold-text">
            ✦ {hero.brand}
          </Link>
          <div className="hidden items-center gap-8 text-sm text-ink2 md:flex">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className="transition hover:text-gold">
                {n.label}
              </a>
            ))}
          </div>
          <Link
            href={hero.ctaHref}
            className="rounded-full bg-gold px-5 py-2 text-sm font-normal text-white shadow-sm transition hover:bg-goldsoft"
          >
            {hero.cta}
          </Link>
        </nav>
      </header>

      {/* Hero */}
      <section className="hero-gradient relative">
        <Starfield />
        <div className="mx-auto flex max-w-3xl flex-col items-center px-6 pb-28 pt-24 text-center md:pt-32">
          <span className="float-in rounded-full border border-[var(--border-soft)] bg-cream/70 px-4 py-1.5 text-xs tracking-wide text-gold">
            {hero.badge}
          </span>
          <h1 className="float-in mt-8 font-serif text-7xl font-semibold tracking-wide text-ink drift">
            {hero.brand}
          </h1>
          <p className="float-in mt-6 font-serif text-2xl text-ink2">{hero.slogan}</p>
          <div className="float-in mt-10 space-y-1.5 font-serif text-ink2">
            {hero.quote.map((q, i) => (
              <p key={i} className={i === 1 ? "text-gold" : ""}>
                {q}
              </p>
            ))}
          </div>
          <p className="float-in mt-8 max-w-xl text-sm leading-loose text-ink3">{hero.story}</p>
          <Link
            href={hero.ctaHref}
            className="float-in mt-12 rounded-full bg-gold px-8 py-3.5 font-normal text-white shadow-lg shadow-[rgba(196,154,108,0.3)] transition hover:scale-105 hover:bg-goldsoft"
          >
            连接我的星尘 →
          </Link>
        </div>
      </section>

      {/* Features */}
      <Section id="features" label={featuresSection.label} title={featuresSection.title} subtitle={featuresSection.subtitle}>
        <div className="grid gap-6 md:grid-cols-3">
          {bigFeatures.map((f) => (
            <div key={f.title} className="card-soft rounded-3xl p-7 transition hover:-translate-y-1">
              <div className="text-3xl">{f.icon}</div>
              <h3 className="mt-4 font-serif text-lg font-medium text-ink">{f.title}</h3>
              <ul className="mt-4 space-y-2 text-sm text-ink2">
                {f.points.map((p) => (
                  <li key={p} className="flex gap-2">
                    <span className="gold-text">✦</span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {smallFeatures.map((f) => (
            <div key={f.title} className="rounded-2xl border border-[var(--border-soft)] bg-cream/60 p-5">
              <div className="text-2xl">{f.icon}</div>
              <h4 className="mt-3 text-sm font-medium text-ink">{f.title}</h4>
              <p className="mt-1.5 text-xs leading-relaxed text-ink3">{f.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Scenarios */}
      <div className="warm-gradient">
        <Section id="scenarios" title={scenariosSection.title} subtitle={scenariosSection.subtitle}>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {scenarios.map((s) => (
              <div key={s.title} className="card-soft rounded-3xl p-6">
                <h3 className="font-serif text-base font-medium text-gold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink2">{s.desc}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-center text-xs text-ink3">✦ {scenariosSection.syncNote}</p>
        </Section>
      </div>

      {/* Pricing */}
      <Section id="pricing" label="" title={pricingSection.title} subtitle={pricingSection.subtitle}>
        <p className="-mt-8 mb-10 text-center text-sm text-ink3">{pricingSection.desc}</p>
        <div className="mx-auto grid max-w-3xl gap-5 sm:grid-cols-2">
          {pricing.map((p) => (
            <div
              key={p.name}
              className={`rounded-3xl p-8 ${
                p.highlight
                  ? "border-2 border-gold bg-[var(--lavender-soft)] shadow-lg shadow-[rgba(196,154,108,0.15)]"
                  : "card-soft"
              }`}
            >
              <h3 className="font-serif text-xl font-medium text-ink">{p.name}</h3>
              <p className="mt-3 font-serif text-3xl font-semibold gold-text">
                {p.price}
                <span className="text-base font-normal text-ink3">{p.period}</span>
              </p>
              <ul className="mt-6 space-y-2 text-sm text-ink2">
                {p.features.map((x) => (
                  <li key={x}>✦ {x}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* Start */}
      <div className="warm-gradient">
        <Section id="start" label="" title={startSection.title} subtitle={startSection.subtitle}>
          <div className="mx-auto grid max-w-4xl gap-6 sm:grid-cols-3">
            {steps.map((s) => (
              <div key={s.n} className="card-soft rounded-3xl p-7 text-center">
                <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-gold/15 font-serif text-lg gold-text">
                  {s.n}
                </div>
                <h3 className="mt-4 font-serif font-medium text-ink">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink2">{s.desc}</p>
              </div>
            ))}
          </div>
        </Section>
      </div>

      {/* CTA */}
      <section className="hero-gradient px-6 py-24 text-center">
        <h2 className="font-serif text-3xl font-medium text-ink md:text-4xl">{cta.title}</h2>
        <Link
          href={hero.ctaHref}
          className="mt-10 inline-block rounded-full bg-gold px-10 py-4 font-normal text-white shadow-lg shadow-[rgba(196,154,108,0.3)] transition hover:scale-105 hover:bg-goldsoft"
        >
          {cta.button} →
        </Link>
      </section>

      <footer className="border-t border-[var(--border-soft)] bg-[var(--warm-white)] py-10 text-center">
        <p className="font-serif text-ink2">{cta.footer}</p>
        <p className="mt-2 text-xs text-ink3">✦ 星尘 Stardust</p>
      </footer>
    </div>
  );
}

function Section({
  id,
  label,
  title,
  subtitle,
  children,
}: {
  id: string;
  label?: string;
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-6 py-20">
      <div className="mb-12 text-center">
        {label ? <p className="text-sm tracking-[0.2em] gold-text">{label}</p> : null}
        <h2 className="mt-3 font-serif text-3xl font-medium text-ink md:text-4xl">{title}</h2>
        <p className="mt-3 text-sm text-ink3">{subtitle}</p>
      </div>
      {children}
    </section>
  );
}
