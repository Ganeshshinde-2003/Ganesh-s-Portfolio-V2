import type { Metadata } from "next";
import Link from "next/link";

import { wsup } from "@/data/wsup";

const URL = "https://ganeshshinde2003.netlify.app/case-studies/wsupmate";

export const metadata: Metadata = {
  title: "W'supMate case study | Ganesh Shinde",
  description:
    "How I built W'supMate, a meetup app with 200+ users on the App Store and Google Play: an Expo app, a Firebase backend, an X bot with a fixed chat flow, and a Next.js website and dashboard.",
  alternates: { canonical: URL },
  openGraph: {
    title: "W'supMate case study | Ganesh Shinde",
    description:
      "Post one line, get matched with people who want the same plan. Live on iOS and Android with 200+ users. Expo, Firebase and a production X bot.",
    url: URL,
    type: "article",
    images: [{ url: "/wsup-cover.png", width: 720, height: 405 }],
  },
};

const Section = ({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) => (
  <section className="mt-16">
    <h2 className="text-2xl md:text-3xl font-bold mb-6">{title}</h2>
    {children}
  </section>
);

const Card = ({ children }: { children: React.ReactNode }) => (
  <div className="rounded-2xl border border-white/[0.1] bg-black-200 p-5 md:p-6">
    {children}
  </div>
);

export default function WsupCaseStudy() {
  const p = wsup;

  return (
    <main className="relative bg-black-100 text-white min-h-screen overflow-hidden mx-auto sm:px-10 px-5">
      <div className="max-w-4xl w-full mx-auto py-16 md:py-24">
        <Link
          href="/#projects"
          className="text-sm text-purple hover:opacity-80 transition-opacity"
        >
          &larr; Back to projects
        </Link>

        <p className="uppercase tracking-widest text-xs text-blue-100 mt-10">
          Case study
        </p>
        <h1 className="text-4xl md:text-6xl font-bold mt-3">{p.name}</h1>
        <p className="text-lg md:text-2xl text-white-100 mt-4 max-w-3xl">
          {p.tagline}
        </p>

        <img
          src="/wsup-cover.png"
          alt="W'supMate: tell us what you want to do and we will find your people"
          className="w-full rounded-2xl border border-white/[0.1] mt-8"
        />

        <div className="flex flex-wrap gap-3 mt-8">
          {p.playStoreUrl ? (
            <a
              href={p.playStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-purple text-black-100 font-semibold px-5 py-2.5 text-sm hover:opacity-90 transition-opacity"
            >
              Get it on Google Play
            </a>
          ) : null}
          {p.appStoreUrl ? (
            <a
              href={p.appStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-white/[0.2] px-5 py-2.5 text-sm hover:bg-white/10 transition-colors"
            >
              Download on the App Store
            </a>
          ) : null}
          {p.websiteUrl ? (
            <a
              href={p.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-white/[0.2] px-5 py-2.5 text-sm hover:bg-white/10 transition-colors"
            >
              Visit the website
            </a>
          ) : null}
        </div>

        {p.screenshots.length > 0 ? (
          <div className="mt-10 flex gap-4 overflow-x-auto snap-x snap-mandatory [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
            {p.screenshots.map((s) => (
              <img
                key={s.src}
                src={s.src}
                alt={s.alt}
                className="h-[420px] w-auto shrink-0 snap-start rounded-2xl border border-white/[0.1]"
              />
            ))}
          </div>
        ) : null}
        {p.screenshots.length > 0 ? (
          <p className="text-xs text-white-100 mt-2">
            Store images from the Google Play listing, shown with sample data.
          </p>
        ) : null}

        <p className="text-sm text-white-100 mt-6">{p.role}</p>
        <div className="flex flex-wrap gap-2 mt-3">
          {p.stack.map((s) => (
            <span
              key={s}
              className="rounded-full border border-white/[0.15] px-3 py-1 text-xs text-white-200"
            >
              {s}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
          {p.stats.map((s) => (
            <Card key={s.label}>
              <p className="text-3xl md:text-4xl font-bold text-purple">
                {s.value}
              </p>
              <p className="text-sm font-semibold mt-1">{s.label}</p>
              <p className="text-xs text-white-100 mt-1">{s.note}</p>
            </Card>
          ))}
        </div>

        <Section title="The problem">
          <p className="text-white-200 leading-relaxed">{p.problem}</p>
        </Section>

        <Section title="How a plan works">
          <ol className="space-y-4">
            {p.flow.map((f, i) => (
              <li key={f.step}>
                <Card>
                  <div className="flex items-start gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-purple text-black-100 text-sm font-bold">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="font-semibold text-lg">{f.step}</h3>
                      <p className="text-white-200 text-sm md:text-base leading-relaxed mt-1">
                        {f.text}
                      </p>
                    </div>
                  </div>
                </Card>
              </li>
            ))}
          </ol>
        </Section>

        <Section title="Five parts I built">
          <div className="grid md:grid-cols-2 gap-4">
            {p.apps.map((a) => (
              <Card key={a.title}>
                <h3 className="font-semibold text-lg">{a.title}</h3>
                <p className="text-white-200 text-sm md:text-base leading-relaxed mt-2">
                  {a.text}
                </p>
              </Card>
            ))}
          </div>
        </Section>

        <Section title="Decisions I am proud of">
          <ul className="space-y-4">
            {p.decisions.map((d) => (
              <li key={d.title}>
                <Card>
                  <h3 className="font-semibold text-lg">{d.title}</h3>
                  <p className="text-white-200 text-sm md:text-base leading-relaxed mt-2">
                    {d.text}
                  </p>
                </Card>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Design rule">
          <Card>
            <p className="text-xl md:text-2xl font-semibold text-purple">
              &ldquo;{p.designRule.quote}&rdquo;
            </p>
            <p className="text-white-200 leading-relaxed mt-3">
              {p.designRule.text}
            </p>
          </Card>
        </Section>

        <Section title="Getting to the stores">
          <ul className="space-y-3 list-disc pl-5 text-white-200 leading-relaxed">
            {p.launch.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </Section>

        <Section title="What shipped">
          <ul className="space-y-3 list-disc pl-5 text-white-200 leading-relaxed">
            {p.built.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </Section>

        <Section title="What is next">
          <p className="text-white-200 leading-relaxed">{p.next}</p>
        </Section>

        <div className="mt-16 pt-8 border-t border-white/[0.1] flex flex-wrap items-center justify-between gap-4">
          <p className="text-white-100 text-sm">
            Want the details behind any of this? Ask the chat on the home page
            or get in touch.
          </p>
          <Link
            href="/#contact"
            className="rounded-lg border border-white/[0.2] px-5 py-2.5 text-sm hover:bg-white/10 transition-colors"
          >
            Contact me
          </Link>
        </div>
      </div>
    </main>
  );
}
