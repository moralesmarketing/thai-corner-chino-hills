import Image from "next/image";

export default function Story() {
  return (
    <section id="story" className="bg-surface-raised py-20">
      <div className="section grid items-center gap-12 md:grid-cols-2">
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl md:order-2">
          <Image
            src="/images/interior.jpg"
            alt="Warm dining room at Thai Corner"
            fill
            sizes="(min-width: 768px) 45vw, 90vw"
            className="object-cover"
          />
        </div>
        <div className="md:order-1">
          <span className="eyebrow">Our Story</span>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
            Cooking the Way It Tastes Back Home
          </h2>
          <blockquote className="mt-6 border-l-2 border-jade pl-5 font-[family-name:var(--font-display)] text-xl italic text-ink">
            &ldquo;We were born and raised in Thailand, and we try to make
            every dish as close to Thailand as possible — especially the
            taste, seasonings, and spiciness.&rdquo;
          </blockquote>
          <p className="mt-6 text-ink-soft">
            Thai Corner is a husband-and-wife-run kitchen tucked into a
            Chino Hills plaza — she cooks, he runs the floor. Regulars come
            back for the boat noodle soup as much as the lunch specials, and
            the spice level is always made to order, exactly how you like
            it.
          </p>
        </div>
      </div>
    </section>
  );
}
