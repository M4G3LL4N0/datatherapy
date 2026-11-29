import Link from "next/link";

const anchors = [
  {
    number: "01",
    title: "Seriousness",
    description: "How severe does the situation appear from the available information?",
  },
  {
    number: "02",
    title: "Personal relevance",
    description: "How directly could it affect you and the context you provide?",
  },
  {
    number: "03",
    title: "Urgency",
    description: "Does anything call for action now, or can it wait for clearer information?",
  },
  {
    number: "04",
    title: "Certainty",
    description: "What is confirmed, and what remains uncertain or speculative?",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      <section className="mx-auto flex min-h-[calc(100vh-8rem)] max-w-6xl flex-col justify-center px-6 pb-24 pt-32">
        <p className="text-xs uppercase tracking-[0.28em] text-white/60">Fear intelligence</p>
        <h1 className="mt-6 max-w-4xl text-5xl font-semibold tracking-tight sm:text-7xl">
          Turn scary information into structured understanding.
        </h1>
        <p className="mt-8 max-w-2xl text-lg leading-8 text-white/75">
          DataTherapy turns fear-triggering headlines, rumors, and spiraling thoughts into a calm brief: context,
          certainty, likely interpretations, and grounded next steps. It is an educational tool, not therapy or emergency support.
        </p>
        <div className="mt-12 flex flex-wrap gap-4">
          <Link
            href="/app"
            className="rounded-full bg-white px-8 py-3 text-sm font-medium text-black transition hover:scale-[1.02] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Try a sample brief
          </Link>
          <Link
            href="/product"
            className="rounded-full border border-white/25 px-8 py-3 text-sm font-medium text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Explore the method
          </Link>
          <Link
            href="/fear-library"
            className="rounded-full border border-white/25 px-8 py-3 text-sm font-medium text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Browse fear patterns
          </Link>
        </div>
      </section>

      <section aria-labelledby="anchors-heading" className="mx-auto max-w-6xl px-6 pb-24">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.24em] text-teal-300">A clearer frame</p>
          <h2 id="anchors-heading" className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
            Four questions help separate signal from spiral.
          </h2>
          <p className="mt-4 text-base leading-7 text-white/70">
            The sample experience organizes an input around these anchors. It labels uncertainty instead of treating a
            confident-sounding claim as a confirmed fact.
          </p>
        </div>
        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {anchors.map((anchor) => (
            <li key={anchor.number} className="rounded-3xl border border-white/10 bg-white/[0.04] p-6">
              <span aria-hidden="true" className="text-xs font-semibold tracking-[0.18em] text-teal-300">
                {anchor.number}
              </span>
              <h3 className="mt-5 text-lg font-semibold">{anchor.title}</h3>
              <p className="mt-3 text-sm leading-6 text-white/70">{anchor.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-teal-500/10 via-white/[0.04] to-transparent p-8 sm:p-12">
          <p className="text-xs uppercase tracking-[0.24em] text-teal-300">Start with an example</p>
          <h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
            See how a worry becomes a readable brief.
          </h2>
          <p className="mt-4 max-w-xl text-base leading-7 text-white/70">
            Try a built-in sample or enter a thought of your own. The current experience generates its brief locally
            from the selected inputs.
          </p>
          <Link
            href="/app"
            className="mt-8 inline-flex rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:bg-teal-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Open the sample experience <span aria-hidden="true" className="ml-2">→</span>
          </Link>
        </div>
        <p className="mt-8 max-w-3xl text-xs leading-6 text-white/60">
          If you are in immediate danger, contact emergency services or appropriate local crisis resources. DataTherapy
          does not provide medical, legal, or financial advice; it offers education and structured interpretation.
        </p>
      </section>
    </main>
  );
}
