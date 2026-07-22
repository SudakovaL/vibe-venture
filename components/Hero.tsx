import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Декоративный фоновый градиент */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-brand-50 to-white"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 -z-10 h-72 w-72 rounded-full bg-brand-200/40 blur-3xl"
      />

      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
        <div className="mx-auto max-w-3xl text-center animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-4 py-1.5 text-sm font-medium text-brand-700">
            <span className="h-2 w-2 rounded-full bg-brand-500" />
            Приём заявок открыт
          </span>

          <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-neutral-900 sm:text-6xl">
            Запусти свой стартап вместе с{" "}
            <span className="bg-gradient-to-r from-brand-500 to-brand-600 bg-clip-text text-transparent">
              Vibe Venture
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-neutral-600 sm:text-xl">
            Мы помогаем основателям превращать идеи в работающий бизнес: менторство,
            инвестиции, комьюнити и экспертиза — всё в одном месте.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#form"
              className="w-full rounded-full bg-brand-500 px-8 py-3.5 text-base font-semibold text-white shadow-card transition-all hover:-translate-y-0.5 hover:bg-brand-600 hover:shadow-card-hover sm:w-auto"
            >
              Оставить заявку
            </a>
            <Link
              href="/about"
              className="w-full rounded-full border border-neutral-200 bg-white px-8 py-3.5 text-base font-semibold text-neutral-800 transition-all hover:-translate-y-0.5 hover:border-neutral-300 hover:shadow-card sm:w-auto"
            >
              Узнать больше
            </Link>
          </div>

          {/* Небольшая статистика */}
          <dl className="mx-auto mt-16 grid max-w-2xl grid-cols-3 gap-6">
            {[
              { value: "120+", label: "стартапов" },
              { value: "$8M", label: "инвестиций" },
              { value: "40+", label: "менторов" },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <dt className="text-3xl font-bold text-neutral-900 sm:text-4xl">
                  {s.value}
                </dt>
                <dd className="mt-1 text-sm text-neutral-500">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
