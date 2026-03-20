export default function Home() {
  const services = [
    {
      title: "Office and Retail Leasing",
      description:
        "Tenant representation and landlord advisory for offices, retail stores, and business spaces.",
    },
    {
      title: "Commercial Investment Advisory",
      description:
        "Data-backed guidance for high-yield commercial assets, including pre-leased and income-generating properties.",
    },
    {
      title: "Industrial and Warehouse Transactions",
      description:
        "Strategic site selection and transaction support for logistics parks, warehouses, and industrial units.",
    },
  ];

  const team = [
    {
      name: "Pramod Pal",
      role: "Founder and Director",
      bio: "Leads strategy and high-value transactions with a client-first approach.",
    },
    {
      name: "Sudhir Chauhan",
      role: "Founder and Director",
      bio: "Specializes in buyer consulting and investment opportunities in growth zones.",
    },
    {
      name: "Ramsajivan Pal",
      role: "Client Success Manager",
      bio: "Ensures seamless documentation, onboarding, and post-sale support.",
    },
  ];

  const testimonials = [
    {
      quote:
        "P and S reality helped us lease a premium office floor within our timeline. Their negotiation and due diligence were excellent.",
      author: "Nexus Tech Solutions",
    },
    {
      quote:
        "From shortlisting to closing, their team handled our retail expansion very professionally across two new locations.",
      author: "Urban Cart Retail Pvt Ltd",
    },
  ];

  const propertyTypes = [
    {
      type: "Grade A Office Towers",
      detail: "Enterprise-ready office spaces in prime business districts.",
    },
    {
      type: "High Street Retail",
      detail: "Storefronts with strong footfall and high brand visibility.",
    },
    {
      type: "Warehouses and Logistics Parks",
      detail: "Distribution-focused assets with efficient transport access.",
    },
    {
      type: "Industrial Units",
      detail: "Production and light-manufacturing spaces across key corridors.",
    },
    {
      type: "Co-working and Managed Offices",
      detail: "Flexible workspace options for startups and growing teams.",
    },
    {
      type: "Commercial Land Parcels",
      detail: "Strategic land opportunities for long-term business development.",
    },
  ];

  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <section className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-14 md:py-20">
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--brand-gold)] text-sm font-bold text-black shadow-sm">
              PS
            </div>
            <h1 className="text-2xl font-bold tracking-tight">
              P and S reality
            </h1>
          </div>
          <nav className="hidden gap-6 text-sm font-medium text-[var(--brand-text-muted)] md:flex">
            <a href="#about" className="hover:text-[var(--foreground)]">
              About
            </a>
            <a href="#services" className="hover:text-[var(--foreground)]">
              Services
            </a>
            <a href="#property-types" className="hover:text-[var(--foreground)]">
              Property Types
            </a>
            <a href="#team" className="hover:text-[var(--foreground)]">
              Team
            </a>
            <a href="#testimonials" className="hover:text-[var(--foreground)]">
              Testimonials
            </a>
            <a href="#contact" className="hover:text-[var(--foreground)]">
              Contact
            </a>
          </nav>
        </header>

        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[var(--brand-hero-from)] via-[var(--brand-hero-via)] to-[var(--brand-hero-to)] px-8 py-14 text-[var(--brand-hero-text)] ring-1 ring-[var(--brand-border)] md:px-14">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[color:var(--brand-gold)]/20 blur-2xl" />
          <p className="mb-4 inline-block rounded-full bg-[color:var(--brand-gold)]/20 px-4 py-1 text-sm">
            Specialists in commercial real estate
          </p>
          <h2 className="max-w-3xl text-4xl font-bold tracking-tight md:text-5xl">
            Trusted advisors for office, retail, and industrial properties
          </h2>
          <p className="mt-5 max-w-2xl text-base text-[var(--brand-text-muted)] md:text-lg">
            We help businesses and investors acquire, lease, and optimize
            commercial assets with complete transparency and local market depth.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button className="rounded-xl bg-[var(--brand-gold)] px-5 py-3 text-sm font-semibold text-black transition hover:bg-[var(--brand-gold-dark)]">
              Get Free Consultation
            </button>
            <button className="rounded-xl border border-[color:var(--brand-gold)]/50 px-5 py-3 text-sm font-semibold text-[var(--foreground)] transition hover:bg-[color:var(--brand-gold)]/10">
              View Company Profile
            </button>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          <article className="rounded-2xl bg-[var(--brand-panel)] p-5 ring-1 ring-[var(--brand-border)]">
            <p className="text-2xl font-bold text-[var(--brand-gold)]">12+</p>
            <p className="text-sm text-[var(--brand-text-muted)]">Years Experience</p>
          </article>
          <article className="rounded-2xl bg-[var(--brand-panel)] p-5 ring-1 ring-[var(--brand-border)]">
            <p className="text-2xl font-bold text-[var(--brand-gold)]">3,500+</p>
            <p className="text-sm text-[var(--brand-text-muted)]">Commercial Clients Served</p>
          </article>
          <article className="rounded-2xl bg-[var(--brand-panel)] p-5 ring-1 ring-[var(--brand-border)]">
            <p className="text-2xl font-bold text-[var(--brand-gold)]">INR 950 Cr+</p>
            <p className="text-sm text-[var(--brand-text-muted)]">Commercial Transactions</p>
          </article>
          <article className="rounded-2xl bg-[var(--brand-panel)] p-5 ring-1 ring-[var(--brand-border)]">
            <p className="text-2xl font-bold text-[var(--brand-gold)]">4.9/5</p>
            <p className="text-sm text-[var(--brand-text-muted)]">Client Satisfaction</p>
          </article>
        </div>
      </section>

      <section id="about" className="mx-auto w-full max-w-6xl px-6 pb-14">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <h3 className="text-3xl font-bold tracking-tight">
              About Our Company
            </h3>
            <p className="mt-4 leading-7 text-[var(--brand-text-muted)]">
              P and S reality is a commercial real estate company focused on
              office, retail, warehouse, and mixed-use opportunities. Our team
              combines local expertise with transparent guidance to deliver the
              right business outcomes.
            </p>
            <p className="mt-4 leading-7 text-[var(--brand-text-muted)]">
              From first consultation to final documentation, we design each
              engagement around occupancy goals, rental yield, and long-term
              asset value.
            </p>
          </div>
          <div className="rounded-2xl bg-[var(--brand-panel)] p-6 ring-1 ring-[var(--brand-border)]">
            <h4 className="text-lg font-semibold">How We Work</h4>
            <ol className="mt-4 space-y-4 text-sm text-[var(--brand-text-muted)]">
              <li>1. Understand your business model, target catchment, and budget</li>
              <li>2. Curate relevant commercial assets and arrange site evaluations</li>
              <li>3. Negotiate lease or purchase terms with legal verification</li>
              <li>4. Close transaction and support handover and occupancy setup</li>
            </ol>
          </div>
        </div>
      </section>

      <section id="services" className="border-y border-[var(--brand-border)] bg-[var(--brand-panel-alt)]">
        <div className="mx-auto w-full max-w-6xl px-6 py-14">
          <h3 className="text-3xl font-bold tracking-tight">
            Professional Services
          </h3>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.title}
                className="rounded-2xl bg-[var(--brand-panel)] p-6 ring-1 ring-[var(--brand-border)] transition hover:-translate-y-1 hover:shadow-md"
              >
                <h4 className="text-lg font-semibold">{service.title}</h4>
                <p className="mt-2 text-sm leading-6 text-[var(--brand-text-muted)]">
                  {service.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="property-types" className="mx-auto w-full max-w-6xl px-6 py-14">
        <h3 className="text-3xl font-bold tracking-tight">
          Property Types We Handle
        </h3>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-[var(--brand-text-muted)]">
          We primarily focus on commercial assets that align with business
          expansion, leasing performance, and investment-grade returns.
        </p>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {propertyTypes.map((item) => (
            <article
              key={item.type}
              className="rounded-2xl bg-[var(--brand-panel)] p-6 ring-1 ring-[var(--brand-border)]"
            >
              <h4 className="text-lg font-semibold">{item.type}</h4>
              <p className="mt-2 text-sm leading-6 text-[var(--brand-text-muted)]">
                {item.detail}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section id="team" className="mx-auto w-full max-w-6xl px-6 py-14">
        <h3 className="text-3xl font-bold tracking-tight">Meet Our Team</h3>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {team.map((member) => (
            <article
              key={member.name}
              className="rounded-2xl bg-[var(--brand-panel)] p-6 ring-1 ring-[var(--brand-border)]"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--brand-border)] text-sm font-bold text-[var(--foreground)]">
                {member.name
                  .split(" ")
                  .map((word) => word[0])
                  .join("")
                  .slice(0, 2)}
              </div>
              <h4 className="text-lg font-semibold">{member.name}</h4>
              <p className="text-sm font-medium text-[var(--brand-gold)]">{member.role}</p>
              <p className="mt-2 text-sm leading-6 text-[var(--brand-text-muted)]">
                {member.bio}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section id="testimonials" className="border-y border-[var(--brand-border)] bg-[var(--brand-panel-alt)]">
        <div className="mx-auto w-full max-w-6xl px-6 py-14">
          <h3 className="text-3xl font-bold tracking-tight">
            Client Testimonials
          </h3>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {testimonials.map((item) => (
              <blockquote
                key={item.author}
                className="rounded-2xl bg-[var(--brand-panel)] p-6 ring-1 ring-[var(--brand-border)]"
              >
                <p className="text-[var(--foreground)]">&quot;{item.quote}&quot;</p>
                <footer className="mt-3 text-sm font-medium text-[var(--brand-gold)]">
                  - {item.author}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="border-t border-[var(--brand-border)] bg-[var(--background)]">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-start justify-between gap-6 px-6 py-12 md:flex-row md:items-center">
          <div>
            <h3 className="text-xl font-semibold">
              Let us grow your commercial footprint
            </h3>
            <p className="mt-1 text-sm text-[var(--brand-text-muted)]">
              Contact our team for office leasing, retail expansion, or
              commercial investment opportunities. We usually respond within one
              business day.
            </p>
          </div>
          <div className="flex gap-3">
            <button className="rounded-xl bg-[var(--brand-gold)] px-5 py-3 text-sm font-semibold text-black transition hover:bg-[var(--brand-gold-dark)]">
              Contact P and S reality
            </button>
            <button className="rounded-xl border border-[color:var(--brand-gold)]/60 px-5 py-3 text-sm font-semibold text-[var(--foreground)] transition hover:bg-[color:var(--brand-gold)]/10">
              Download Brochure
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
