import type { Metadata } from "next";
import { menu, business } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Menu | Thai Corner Chino Hills",
  description:
    "Full menu for Thai Corner in Chino Hills, CA — appetizers, salads, curries, noodle soups, pan-fried noodles, fried rice, and lunch specials.",
};

export default function MenuPage() {
  return (
    <div className="section py-16">
      <div className="max-w-xl">
        <span className="eyebrow">Full Menu</span>
        <h1 className="mt-3 text-4xl font-semibold sm:text-5xl">Menu</h1>
        <p className="mt-4 text-ink-soft">
          Every dish is made to order — let us know your spice preference.
          For delivery, order through{" "}
          <a
            href={business.grubhubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-jade hover:text-jade-dark"
          >
            Grubhub
          </a>
          , or call {business.phone} for pickup.
        </p>
      </div>

      <nav className="mt-8 flex flex-wrap gap-2">
        {menu.map((cat) => (
          <a key={cat.id} href={`#${cat.id}`} className="badge badge-jade">
            {cat.title}
          </a>
        ))}
      </nav>

      <div className="mt-12 space-y-16">
        {menu.map((cat) => (
          <section key={cat.id} id={cat.id} className="scroll-mt-24">
            <h2 className="border-b border-[var(--surface-line)] pb-3 text-2xl font-semibold">
              {cat.title}
            </h2>
            <ul className="mt-6 grid gap-x-10 gap-y-5 sm:grid-cols-2">
              {cat.items.map((item) => (
                <li key={item.name} className="flex justify-between gap-4">
                  <div>
                    <p className="font-medium text-ink">{item.name}</p>
                    {item.description && (
                      <p className="mt-0.5 text-sm text-ink-soft">{item.description}</p>
                    )}
                  </div>
                  <span className="shrink-0 whitespace-nowrap font-semibold text-jade-dark">
                    {item.price}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
