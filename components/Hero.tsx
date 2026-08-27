import Image from "next/image";
import { business } from "@/lib/site-data";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="section grid items-center gap-12 py-16 md:grid-cols-2 md:py-24">
        <div>
          <span className="eyebrow">Chino Hills, CA</span>
          <h1 className="mt-4 font-[family-name:var(--font-display)] text-4xl leading-[1.08] font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            {business.tagline}
          </h1>
          <p className="mt-6 max-w-md text-lg text-ink-soft">
            A family-run Thai kitchen serving boat noodle soup, curries, and
            wok-tossed noodles made fresh to order — the way it tastes back
            home.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href={business.grubhubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Order Online
            </a>
            <a href="/menu" className="btn btn-ghost">
              View Menu
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-6 text-sm text-ink-soft">
            <div className="flex items-center gap-2">
              <span className="font-[family-name:var(--font-display)] text-2xl font-semibold text-ink">
                {business.rating.yelp.score}
              </span>
              <span>
                ★ Yelp
                <br />
                {business.rating.yelp.count} reviews
              </span>
            </div>
            <div className="h-8 w-px bg-[var(--surface-line)]" />
            <div className="flex items-center gap-2">
              <span className="font-[family-name:var(--font-display)] text-2xl font-semibold text-ink">
                {business.rating.grubhub.score}
              </span>
              <span>
                ★ Grubhub
                <br />
                {business.rating.grubhub.count} ratings
              </span>
            </div>
          </div>
        </div>

        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl shadow-xl md:aspect-[5/6]">
          <Image
            src="/images/hero-pad-thai.jpg"
            alt="Fresh pad Thai with herbs and lime at Thai Corner"
            fill
            priority
            sizes="(min-width: 768px) 45vw, 90vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
