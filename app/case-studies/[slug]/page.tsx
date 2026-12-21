import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, BadgeCheck, CheckCircle2, Play, ShieldCheck } from "lucide-react";
import { site, defaultOgImage } from "@/lib/site";
import {
  caseStudyPages,
  caseStudyIndustries,
  caseStudyKindLabel,
  caseStudyNeighbours,
  findCaseStudyPage,
  type CaseStudyPage,
} from "@/lib/case-study-pages";
import { parseCaption } from "@/lib/case-study-text";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { BookingForm } from "@/components/layout/BookingForm";
import { CTABanner } from "@/components/ui/CTABanner";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import { PageByline } from "@/components/seo/PageByline";
import { Testimonials } from "@/components/sections/Testimonials";
import { CaseStudyVideo } from "@/components/case-studies/CaseStudyVideo";

export async function generateStaticParams() {
  return caseStudyPages.map((p) => ({ slug: p.slug }));
}

/** Renders [anchor](/path) links inside analysis text. */
function richText(text: string) {
  const parts = text.split(/(\[[^\]]+\]\(\/[^)\s]*\))/g);
  return parts.map((part, i) => {
    const m = part.match(/^\[([^\]]+)\]\((\/[^)\s]*)\)$/);
    return m ? (
      <Link key={i} href={m[2]} className="text-lime underline underline-offset-2">
        {m[1]}
      </Link>
    ) : (
      part
    );
  });
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = findCaseStudyPage(slug);
  if (!page) return { title: "Case Study Not Found | QualifiedLeadsX" };

  const canonical = `${site.url}/case-studies/${page.slug}`;
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical },
    // The 13 hand-built breakdowns are indexed and in the sitemap. The other pages are
    // live and linked from the hub, and stay out of the index until the owner opens them.
    ...(page.named ? {} : { robots: { index: false, follow: true } }),
    openGraph: {
      images: [defaultOgImage],
      title: page.title,
      description: page.description,
      url: canonical,
      siteName: site.name,
      type: "article",
    },
  };
}

const steps = [
  {
    title: "Offer and angle",
    body: "We start with the offer and the message, so the ad speaks to the people who can buy and puts off the ones who cannot.",
  },
  {
    title: "Ads on Meta",
    body: "Creatives and audiences are tested in small batches. Budget moves to what the numbers support, and the rest is cut.",
  },
  {
    title: "Qualification",
    body: "Leads answer qualifying questions before they reach the sales team, and where it fits they confirm their phone number with a one-time code.",
  },
  {
    title: "Follow-up and booking",
    body: "New leads are contacted fast and followed up until they book, so the calendar fills with people who expect the call.",
  },
];

function StudyCard({ page }: { page: CaseStudyPage }) {
  const it = page.item;
  return (
    <Link
      href={`/case-studies/${page.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-panel transition-colors hover:border-lime/40"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-ink">
        <Image
          src={it.thumbnailSrc ?? it.mediaSrc}
          alt={page.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <span className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent" />
        {it.type === "video" && (
          <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full border border-line bg-ink/70 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-lime backdrop-blur">
            <Play className="h-3 w-3 fill-current" /> Video
          </span>
        )}
        {page.stats[0] && (
          <span className="absolute bottom-3 left-4 font-mono text-2xl font-bold text-lime">{page.stats[0].value}</span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400">{caseStudyIndustries[page.industry].label}</p>
        <h3 className="mt-2 font-semibold leading-snug text-white group-hover:text-lime">{page.title}</h3>
        <p className="mt-2 line-clamp-2 text-sm text-slate-300">{page.summary}</p>
      </div>
    </Link>
  );
}

export default async function IndividualCaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const page = findCaseStudyPage(slug);
  if (!page) notFound();
  // Old ID-based URLs and any other alias go to the one real URL.
  if (slug !== page.slug) permanentRedirect(`/case-studies/${page.slug}`);

  const { item, stats, summary } = page;
  const path = `/case-studies/${page.slug}`;
  const industry = caseStudyIndustries[page.industry];
  const { prev, next, position, total } = caseStudyNeighbours(page.slug);
  const isVideo = item.type === "video" && item.mediaSrc.endsWith(".mp4");
  const poster = item.thumbnailSrc ?? item.mediaSrc;
  const images = isVideo ? [] : item.mediaFiles?.length ? item.mediaFiles : [item.mediaSrc];
  const blocks = parseCaption(item.description);
  const hasWriteUp = blocks.reduce((n, b) => n + (b.type === "p" ? b.lines : b.items).join(" ").length, 0) > 160;

  const sameIndustry = caseStudyPages.filter((p) => p.industry === page.industry && p.slug !== page.slug && p.slug !== next.slug);
  const filler = caseStudyPages.filter((p) => p.named && p.slug !== page.slug && p.slug !== next.slug && p.industry !== page.industry);
  const more = [...sameIndustry, ...filler].slice(0, 3);

  const isResult = page.kind === "result";
  const faqs = [
    {
      q: isResult ? "Where do the numbers in this case study come from?" : "Where does the information on this page come from?",
      a: isResult
        ? `They are the figures the campaign reported at the time, shown in the ${isVideo ? "video" : "screenshot"} on this page and in the write-up below it. Nothing has been added or estimated.`
        : `It comes from the ${isVideo ? "video" : "screenshot"} on this page and the write-up published with it. Nothing has been added.`,
    },
    {
      q: isResult ? "What did QualifiedLeadsX do for this client?" : "What does this page cover?",
      a: summary,
    },
    {
      q: "Can these results be replicated for my business?",
      a: "Results depend on the offer, market, budget and follow-up, so no result is guaranteed. On a free strategy call we look at your offer and show you which parts of this system fit and what a realistic outcome looks like. Pricing is custom quoted.",
    },
    {
      q: "How do I get started?",
      a: "Book a free 30-minute strategy call or message us on WhatsApp. We look at your offer, your market and your current numbers, then tell you plainly whether this system is a fit.",
    },
  ];

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${site.url}${path}#article`,
        headline: page.h1,
        description: summary.slice(0, 300),
        image: `${site.url}${poster}`,
        author: { "@type": "Organization", name: site.name, url: site.url },
        publisher: { "@type": "Organization", name: site.name, url: site.url },
      },
      {
        "@type": "FAQPage",
        "@id": `${site.url}${path}#faq`,
        mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };

  return (
    <>
      <AnnouncementBar />
      <Nav />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "/" },
          { name: "Case Studies", url: "/case-studies" },
          { name: page.title, url: path },
        ]}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <main className="min-h-screen bg-ink text-fog">
        {/* Hero: result, key figures, media */}
        <section className="relative overflow-hidden border-b border-line pb-14 pt-24 sm:pb-20 sm:pt-28">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_20%_0%,color-mix(in_oklab,var(--color-lime)_14%,transparent),transparent_70%)]" />
          <div className={`relative mx-auto grid max-w-6xl items-start gap-10 px-4 sm:px-6 lg:gap-14 ${isVideo ? "lg:grid-cols-[1fr_380px]" : "lg:grid-cols-[1.1fr_1fr]"}`}>
            <div className="min-w-0">
              <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-slate-400">
                <Link href="/" className="hover:text-lime">Home</Link>
                <span>/</span>
                <Link href="/case-studies" className="hover:text-lime">Case studies</Link>
                <span>/</span>
                <span className="text-slate-300">{industry.label}</span>
              </nav>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-lime/30 bg-lime/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-lime">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  {caseStudyKindLabel[page.kind]}
                </span>
                <span className="rounded-full border border-line px-3 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-slate-300">
                  {industry.label}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400">
                  {position} of {total}
                </span>
              </div>
              <h1 className="mt-5 text-balance text-3xl font-bold leading-[1.08] tracking-tight text-white sm:text-4xl lg:text-5xl">{page.h1}</h1>
              <PageByline path={path} className="mt-5" />
              <p className="short-answer mt-6 text-lg leading-relaxed text-slate-200">{summary}</p>

              {stats.length > 0 && (
                <dl className="mt-8 grid grid-cols-2 gap-3">
                  {stats.map((st) => (
                    <div key={st.label} className="rounded-2xl border border-line bg-panel/70 p-4">
                      <dd className="font-mono text-xl font-bold text-lime sm:text-2xl">{st.value}</dd>
                      <dt className="mt-1 text-xs leading-snug text-slate-300">{st.label}</dt>
                    </div>
                  ))}
                </dl>
              )}

              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="#get-plan" className="inline-flex items-center justify-center rounded-full bg-lime px-6 py-3 text-sm font-bold text-ink transition hover:shadow-[0_0_40px_-8px_var(--color-lime)]">
                  Get a plan like this for my business
                </Link>
                <WhatsAppButton placement="case_study_hero" />
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
                <Link href="/case-studies" className="inline-flex items-center gap-1.5 text-slate-300 hover:text-lime">
                  <ArrowLeft className="h-4 w-4" /> All case studies
                </Link>
                <Link href={`/case-studies/${next.slug}`} className="inline-flex items-center gap-1.5 font-semibold text-lime hover:underline">
                  Next case study <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="mx-auto w-full max-w-[420px] lg:sticky lg:top-24 lg:max-w-none">
              {isVideo ? (
                <CaseStudyVideo
                  src={item.mediaSrc}
                  poster={poster}
                  title={page.title}
                  next={{ href: `/case-studies/${next.slug}`, title: next.title }}
                />
              ) : (
                <div className="space-y-4">
                  {images.map((src, i) => (
                    <div key={src} className="overflow-hidden rounded-3xl border border-line bg-black shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)]">
                      <Image
                        src={src}
                        alt={`Screenshot ${images.length > 1 ? `${i + 1} ` : ""}from the campaign: ${page.title}`}
                        width={1200}
                        height={1400}
                        sizes="(max-width: 1024px) 100vw, 45vw"
                        className="mx-auto h-auto max-h-[78vh] w-full object-contain"
                        priority={i === 0}
                      />
                    </div>
                  ))}
                </div>
              )}
              <p className="mt-3 text-center text-xs text-slate-400">
                {isVideo ? "Video breakdown recorded from the campaign" : "Screenshot taken from the campaign dashboard"}
              </p>
            </div>
          </div>
        </section>

        {/* Breakdown */}
        <section className="border-b border-line py-14 sm:py-20">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.45fr_1fr] lg:gap-14">
            <div className="min-w-0 space-y-12">
              {page.analysis?.map((sec) => (
                <div key={sec.heading}>
                  <h2 className="text-2xl font-bold text-white">{sec.heading}</h2>
                  <div className="mt-4 space-y-4 leading-relaxed text-slate-300">
                    {sec.body.map((para, i) => (
                      <p key={i}>{richText(para)}</p>
                    ))}
                    {sec.bullets && (
                      <ul className="space-y-2">
                        {sec.bullets.map((b) => (
                          <li key={b} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-lime" />{b}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              ))}

              {hasWriteUp && (
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-lime">The full breakdown</p>
                  <h2 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
                    {isResult ? "What happened, in the campaign's own numbers" : "The write-up in full"}
                  </h2>
                  <div className="mt-6 space-y-5 rounded-3xl border border-line bg-panel p-6 leading-relaxed text-slate-300 sm:p-8">
                    {blocks.map((b, i) =>
                      b.type === "list" ? (
                        <ul key={i} className="space-y-2.5">
                          {b.items.map((t) => (
                            <li key={t} className="flex gap-3">
                              <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-lime" />
                              <span className="text-slate-200">{t}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p key={i} className={b.lines.length === 1 && /[:?]$/.test(b.lines[0]) && b.lines[0].length < 90 ? "font-semibold text-white" : undefined}>
                          {b.lines.map((line, j) => (
                            <span key={j} className="block">{line}</span>
                          ))}
                        </p>
                      )
                    )}
                  </div>
                  <p className="mt-3 text-xs text-slate-400">
                    Written by the team that ran the campaign. Figures are shown as they were reported at the time.
                  </p>
                </div>
              )}

              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-lime">The system</p>
                <h2 className="mt-3 text-2xl font-bold text-white sm:text-3xl">How results like this are built</h2>
                <ol className="mt-6 grid gap-4 sm:grid-cols-2">
                  {steps.map((s, i) => (
                    <li key={s.title} className="rounded-2xl border border-line bg-panel p-5">
                      <span className="font-mono text-xs text-lime">0{i + 1}</span>
                      <h3 className="mt-2 font-semibold text-white">{s.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-300">{s.body}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
              {stats.length > 0 && (
                <div className="rounded-3xl border border-lime/30 bg-lime/[0.05] p-6">
                  <h2 className="flex items-center gap-2 text-lg font-bold text-white">
                    <BadgeCheck className="h-5 w-5 text-lime" /> Key figures
                  </h2>
                  <ul className="mt-4 space-y-3 text-sm text-slate-300">
                    {stats.map((st) => (
                      <li key={st.label} className="flex items-baseline justify-between gap-4 border-b border-line/60 pb-2 last:border-0 last:pb-0">
                        <span>{st.label}</span>
                        <span className="shrink-0 font-mono font-bold text-white">{st.value}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="rounded-3xl border border-line bg-panel p-6">
                <h2 className="text-lg font-bold text-white">Related services</h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {page.related.map((r) => (
                    <li key={r.href}>
                      <Link href={r.href} className="inline-block rounded-full border border-line px-4 py-2 text-sm text-slate-200 hover:border-lime hover:text-lime">{r.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-3xl border border-line bg-panel p-6">
                <h2 className="text-lg font-bold text-white">Run the numbers for your offer</h2>
                <ul className="mt-4 space-y-2 text-sm">
                  <li><Link href="/tools/roas-calculator" className="text-slate-300 hover:text-lime">ROAS and break-even calculator →</Link></li>
                  <li><Link href="/tools/cost-per-booked-call-calculator" className="text-slate-300 hover:text-lime">Cost per booked call calculator →</Link></li>
                  <li><Link href="/tools/cost-per-lead-calculator" className="text-slate-300 hover:text-lime">Cost per lead calculator →</Link></li>
                  <li><Link href="/benchmarks/cost-per-lead-by-industry" className="text-slate-300 hover:text-lime">Cost per lead by industry →</Link></li>
                  <li><Link href="/pricing" className="text-slate-300 hover:text-lime">Lead generation pricing →</Link></li>
                </ul>
              </div>
              <div className="rounded-3xl border border-[#25D366]/30 bg-[#25D366]/[0.05] p-6">
                <h2 className="text-lg font-bold text-white">Have a question about this result?</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">Message the team directly. The chat opens with this case study already named.</p>
                <WhatsAppButton placement="case_study_aside" variant="solid" className="mt-4 w-full" />
              </div>
            </aside>
          </div>
        </section>

        {/* Next case study */}
        <section className="border-b border-line py-14 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Link
              href={`/case-studies/${next.slug}`}
              className="group grid overflow-hidden rounded-[2rem] border border-lime/30 bg-gradient-to-br from-[#07190e] via-panel to-panel transition-colors hover:border-lime sm:grid-cols-[260px_1fr]"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-ink sm:aspect-auto sm:min-h-[220px]">
                <Image
                  src={next.item.thumbnailSrc ?? next.item.mediaSrc}
                  alt={next.title}
                  fill
                  sizes="(max-width: 640px) 100vw, 260px"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.05]"
                />
                <span className="absolute inset-0 bg-ink/35" />
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-lime text-ink shadow-[0_0_40px_-6px_var(--color-lime)] transition-transform duration-300 group-hover:scale-110">
                    {next.item.type === "video" ? <Play className="ml-0.5 h-6 w-6 fill-current" /> : <ArrowRight className="h-6 w-6" />}
                  </span>
                </span>
              </div>
              <div className="flex flex-col justify-center p-6 sm:p-9">
                <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-lime">Next case study · {caseStudyIndustries[next.industry].label}</p>
                <h2 className="mt-3 text-balance text-2xl font-bold leading-tight text-white group-hover:text-lime sm:text-3xl">{next.title}</h2>
                <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-slate-300">{next.summary}</p>
                <span className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-lime px-6 py-3 text-sm font-bold text-ink">
                  {next.item.type === "video" ? "Play next case study" : "Open next case study"} <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
            <div className="mt-5 flex items-center justify-between gap-4 text-sm">
              <Link href={`/case-studies/${prev.slug}`} className="inline-flex min-w-0 items-center gap-1.5 text-slate-300 hover:text-lime">
                <ArrowLeft className="h-4 w-4 shrink-0" />
                <span className="truncate">Previous: {prev.title}</span>
              </Link>
              <Link href="/case-studies" className="shrink-0 text-slate-300 hover:text-lime">All {total} case studies</Link>
            </div>
          </div>
        </section>

        {/* Client video testimonials */}
        <Testimonials />

        {/* More case studies */}
        <section className="border-y border-line py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-lime">More results</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white">
              {sameIndustry.length >= 3 ? `More ${industry.label.toLowerCase()} case studies` : "More case studies"}
            </h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {more.map((p) => (
                <StudyCard key={p.slug} page={p} />
              ))}
            </div>
            <div className="mt-8 text-center">
              <Link href="/case-studies" className="inline-flex rounded-full border border-line px-6 py-3 text-sm text-slate-200 hover:border-lime/50 hover:text-lime">See all case studies →</Link>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="border-b border-line py-14 sm:py-20">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">Questions about this case study</h2>
            <div className="mt-8 space-y-3">
              {faqs.map((f, i) => (
                <details key={f.q} open={i === 0} className="group rounded-2xl border border-line bg-panel px-5 py-1 open:border-lime/30">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold text-white [&::-webkit-details-marker]:hidden">
                    <h3 className="text-base text-white">{f.q}</h3>
                    <span className="text-slate-300 transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="pb-5 text-sm leading-relaxed text-slate-300">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Lead form */}
        <section id="get-plan" className="scroll-mt-24 py-14 sm:py-20">
          <div className="mx-auto grid max-w-6xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-2">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-lime">Your turn</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">Want a result like this?</h2>
              <p className="mt-4 text-slate-300">Tell us about your offer. On a free 30-minute strategy call we show you which parts of this system fit your business and what a realistic outcome looks like for your market and budget.</p>
              <ul className="mt-6 space-y-2.5 text-sm text-slate-300">
                {[
                  "Ads, funnel, follow-up and booking run in your own accounts",
                  "Every number reported, from cost per lead to cost per client",
                  "Custom quoted, no long-term lock-in",
                ].map((t) => (
                  <li key={t} className="flex gap-2.5"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-lime" />{t}</li>
                ))}
              </ul>
              <div className="mt-8">
                <p className="text-sm text-slate-400">Prefer to chat first?</p>
                <WhatsAppButton placement="case_study_form" className="mt-3" />
              </div>
            </div>
            <BookingForm source={path} />
          </div>
        </section>

        <CTABanner compact />
      </main>
      <Footer />
    </>
  );
}
