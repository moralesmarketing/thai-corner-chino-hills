export default function Story() {
  return (
    <section id="story" className="relative overflow-hidden py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_100%,rgba(181,35,45,0.08),transparent_60%)]" />
      <div className="section relative max-w-2xl text-center mx-auto">
        <span className="eyebrow">Our Story</span>
        <h2 className="mt-3 text-3xl sm:text-4xl">
          Cooking the Way It Tastes Back Home
        </h2>
        <div className="divider mt-6" />

        <blockquote className="mt-10 font-[family-name:var(--font-display)] text-2xl italic leading-relaxed text-ink sm:text-3xl">
          &ldquo;We were born and raised in Thailand, and we try to make
          every dish as close to Thailand as possible — especially the
          taste, seasonings, and spiciness.&rdquo;
        </blockquote>

        <p className="mx-auto mt-8 max-w-md text-ink-soft">
          Thai Corner is a husband-and-wife-run kitchen — regulars come
          back for the boat noodle soup as much as the lunch specials, and
          the spice level is always made to order, exactly how you like
          it.
        </p>
      </div>
    </section>
  );
}
