import { testimonials, business } from "@/lib/site-data";

export default function Testimonials() {
  return (
    <section className="section py-20">
      <div className="max-w-xl">
        <span className="eyebrow">Reviews</span>
        <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
          {business.rating.yelp.count}+ Reviews, {business.rating.yelp.score} Stars
        </h2>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((t) => (
          <figure
            key={t.author}
            className="flex flex-col rounded-2xl border border-[var(--surface-line)] bg-surface-raised p-6"
          >
            <blockquote className="flex-1 text-sm leading-relaxed text-ink">
              &ldquo;{t.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-5 flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold">{t.author}</p>
                <p className="text-xs text-ink-faint">{t.location}</p>
              </div>
              <span className="badge badge-jade">{t.source}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
