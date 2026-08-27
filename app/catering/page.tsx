import type { Metadata } from "next";
import { business } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Catering | Thai Corner Chino Hills",
  description:
    "Book Thai Corner for your next event in Chino Hills — call ahead with your date and headcount to get catering options.",
};

export default function CateringPage() {
  return (
    <div className="section py-16">
      <div className="max-w-xl">
        <span className="eyebrow">Catering</span>
        <h1 className="mt-3 text-4xl font-semibold sm:text-5xl">
          Bring Thai Corner to Your Event
        </h1>
        <p className="mt-4 text-ink-soft">
          From office lunches to family gatherings, Thai Corner can put
          together a spread of favorites — curries, noodles, satay, and
          more — for your next event. Call ahead with your date and
          headcount and the team will help you build a package.
        </p>

        <div className="mt-8 rounded-2xl border border-[var(--surface-line)] bg-surface-raised p-6">
          <p className="text-sm font-semibold text-ink">Call to book catering</p>
          <a href={business.phoneHref} className="mt-1 block text-2xl font-semibold text-jade-dark">
            {business.phone}
          </a>
          <p className="mt-3 text-sm text-ink-soft">
            {business.address.line1}, {business.address.line2}
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-4">
          <a href={business.phoneHref} className="btn btn-primary">
            Call Now
          </a>
          <a href="/menu" className="btn btn-ghost">
            Browse Menu
          </a>
        </div>
      </div>
    </div>
  );
}
