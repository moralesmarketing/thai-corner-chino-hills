import Image from "next/image";
import { fanFavorites } from "@/lib/site-data";

const imageMap: Record<string, string> = {
  "Boat Noodle Soup": "/images/boat-noodle-soup.jpg",
  "Pad Thai": "/images/hero-pad-thai.jpg",
  "Green Curry": "/images/green-curry.jpg",
  "Crying Tiger": "/images/crying-tiger.jpg",
  "Pineapple Fried Rice": "/images/pineapple-fried-rice.jpg",
  "Chicken Satay": "/images/chicken-satay.jpg",
};

const tagClass: Record<string, string> = {
  Signature: "badge-chili",
  "Most Popular": "badge-gold",
  "Best Seller": "badge-jade",
};

export default function FanFavorites() {
  return (
    <section id="favorites" className="section py-20">
      <div className="max-w-xl">
        <span className="eyebrow">Fan Favorites</span>
        <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
          What Chino Hills Orders Most
        </h2>
        <p className="mt-4 text-ink-soft">
          Cross-checked against 655 Yelp reviews and Grubhub&apos;s best-seller
          list — these are the dishes regulars keep coming back for.
        </p>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {fanFavorites.map((dish) => (
          <div
            key={dish.name}
            className="group overflow-hidden rounded-2xl border border-[var(--surface-line)] bg-surface-raised"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <Image
                src={imageMap[dish.name]}
                alt={dish.name}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className={`badge ${tagClass[dish.tag] ?? "badge-jade"} absolute left-4 top-4`}>
                {dish.tag}
              </span>
            </div>
            <div className="p-5">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="text-lg font-semibold">{dish.name}</h3>
                <span className="text-sm font-semibold text-jade-dark">{dish.price}</span>
              </div>
              <p className="mt-2 text-sm text-ink-soft">{dish.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
