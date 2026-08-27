import Link from "next/link";
import { business } from "@/lib/site-data";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--surface-line)] bg-surface-raised">
      <div className="section grid gap-10 py-14 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-jade text-sm font-semibold text-white">
              TC
            </span>
            <span className="font-[family-name:var(--font-display)] text-lg font-semibold">
              {business.name}
            </span>
          </div>
          <p className="mt-4 max-w-xs text-sm text-ink-soft">
            Family-run Thai kitchen in Chino Hills — every dish made close to
            how it tastes back home.
          </p>
        </div>

        <div>
          <h3 className="eyebrow">Visit</h3>
          <p className="mt-3 text-sm text-ink-soft">
            {business.address.line1}
            <br />
            {business.address.line2}
          </p>
          <a href={business.phoneHref} className="mt-2 block text-sm font-semibold text-ink hover:text-jade">
            {business.phone}
          </a>
          <a
            href={business.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 block text-sm text-jade hover:text-jade-dark"
          >
            Get directions
          </a>
        </div>

        <div>
          <h3 className="eyebrow">Order &amp; Explore</h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link href="/menu" className="text-ink-soft hover:text-jade">
                Full Menu
              </Link>
            </li>
            <li>
              <a href={business.grubhubUrl} target="_blank" rel="noopener noreferrer" className="text-ink-soft hover:text-jade">
                Order on Grubhub
              </a>
            </li>
            <li>
              <a href={business.yelpUrl} target="_blank" rel="noopener noreferrer" className="text-ink-soft hover:text-jade">
                Reviews on Yelp
              </a>
            </li>
            <li>
              <Link href="/catering" className="text-ink-soft hover:text-jade">
                Catering
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[var(--surface-line)] py-6">
        <p className="section text-xs text-ink-faint">
          © {new Date().getFullYear()} {business.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
