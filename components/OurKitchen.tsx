import Image from "next/image";

export default function OurKitchen() {
  return (
    <section className="relative overflow-hidden py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(181,35,45,0.07),transparent_60%)]" />
      <div className="section relative grid items-center gap-14 md:grid-cols-2">
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm">
          <Image
            src="/images/interior.jpg"
            alt="Warm, casual dining room at Thai Corner"
            fill
            sizes="(min-width: 768px) 45vw, 90vw"
            className="object-cover"
          />
        </div>
        <div>
          <div className="mb-6 h-px w-16 bg-gradient-to-r from-gold to-transparent" />
          <span className="eyebrow">The Kitchen</span>
          <h2 className="mt-3 text-3xl sm:text-4xl">
            Small Space.
            <br />
            Big Flavor.
          </h2>
          <p className="mt-6 max-w-md text-ink-soft">
            Thai Corner is a husband-and-wife-run kitchen tucked into a
            Chino Hills plaza — she cooks, he runs the floor. It&apos;s
            small, casual, and built for regulars who come back twice a
            week.
          </p>
          <p className="mt-4 max-w-md text-ink-soft">
            Every dish is made to order, and the spice level is always
            yours to call — from mild to full Thai-style heat.
          </p>
        </div>
      </div>
    </section>
  );
}
