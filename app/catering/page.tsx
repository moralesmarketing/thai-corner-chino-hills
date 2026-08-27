import type { Metadata } from "next";
import { business } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Catering | Thai Corner Chino Hills",
  description:
    "Book Thai Corner for your next event in Chino Hills — call ahead with your date and headcount to get catering options.",
};

export default function CateringPage() {
  return (
    <div>
      <div className="page-header">
        <span className="eyebrow">Catering</span>
        <h1 className="mt-3 text-5xl sm:text-6xl">Bring Thai Corner to Your Event</h1>
        <div className="divider mt-6" />
      </div>

      <div className="section pb-24">
        <div className="mx-auto max-w-xl text-center">
          <p className="text-ink-soft">
            From office lunches to family gatherings, Thai Corner can put
            together a spread of favorites — curries, noodles, satay, and
            more — for your next event. Call ahead with your date and
            headcount and the team will help you build a package.
          </p>

          <div className="mt-10 rounded-sm border border-[var(--surface-line)] bg-surface-raised p-8">
            <p className="text-xs font-medium uppercase tracking-[0.15em] text-ink-soft">
              Call to book catering
            </p>
            <a href={business.phoneHref} className="mt-2 block font-[family-name:var(--font-display)] text-3xl font-bold text-gold">
              {business.phone}
            </a>
            <p className="mt-3 text-sm text-ink-soft">
              {business.address.line1}, {business.address.line2}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a href={business.phoneHref} className="btn btn-primary">
              Call Now
            </a>
            <a href="/menu" className="btn btn-ghost">
              Browse Menu
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
