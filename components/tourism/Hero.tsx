import Image from "next/image";
import Link from "next/link";

export default function Hero({ data }: any) {
  return (
    <section className="relative flex min-h-[540px] items-end overflow-hidden md:min-h-[max(600px,78vh)]">
      <Image
        src={data.image}
        alt={data.title}
        fill
        sizes="100vw"
        className="object-cover object-[70%_center]"
        priority
      />

      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/65 to-black/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

      <div className="relative z-10 flex w-full items-end">
        <div className="w-full px-4 pb-8 pt-10 sm:px-6 md:px-10 md:pb-12 md:pt-16">
          <div className="mx-auto max-w-6xl">
            <div className="max-w-3xl rounded-2xl bg-black/60 p-5 text-white sm:p-7 shadow-2xl backdrop-blur-md md:p-10">
              {data.eyebrow && (
                <p className="mb-3 text-sm font-medium uppercase tracking-[0.22em] !text-white/75">
                  {data.eyebrow}
                </p>
              )}

              <h1 className="text-[clamp(2rem,8vw,2.5rem)] font-semibold leading-tight drop-shadow-xl md:text-6xl">
                {data.title}
              </h1>

              <p className="mt-4 max-w-2xl text-base leading-relaxed !text-white/95 drop-shadow-md md:text-xl">
                {data.description}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/events"
                  className="rounded-full border border-transparent bg-white px-5 py-3 text-sm font-semibold text-black transition hover:bg-white/90"
                >
                  View Events
                </Link>

                <Link
                  href="/glenwood-ar-restaurants"
                  className="rounded-full border border-white/40 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
                >
                  Restaurants
                </Link>

                <Link
                  href="/glenwood-ar-cabins"
                  className="rounded-full border border-white/30 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Cabins & Stays
                </Link>
                <Link
                  href="/explore"
                  className="rounded-full border border-white/30 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Things To Do
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}