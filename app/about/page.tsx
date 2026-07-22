import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "О нас — Vibe Venture",
  description:
    "История, миссия и подход Vibe Venture — акселератора для основателей стартапов.",
};

const timeline = [
  {
    year: "2021",
    title: "Начало",
    text: "Небольшая команда предпринимателей запустила первую менторскую программу для друзей-основателей.",
  },
  {
    year: "2022",
    title: "Первый набор",
    text: "Мы провели открытый отбор и приняли 20 стартапов. Половина из них привлекла первые инвестиции.",
  },
  {
    year: "2023",
    title: "Сеть инвесторов",
    text: "Сформировали пул из 40+ менторов и партнёрских фондов по всему рынку.",
  },
  {
    year: "2024",
    title: "Масштаб",
    text: "Через программу прошло более 120 команд, а объём привлечённых инвестиций превысил $8M.",
  },
];

const steps = [
  {
    step: "01",
    title: "Заявка",
    text: "Вы рассказываете о проекте через короткую форму на сайте.",
  },
  {
    step: "02",
    title: "Отбор",
    text: "Мы изучаем идею, команду и потенциал, затем связываемся с вами.",
  },
  {
    step: "03",
    title: "Программа",
    text: "12 недель менторства, работы над продуктом и подготовки к инвестициям.",
  },
  {
    step: "04",
    title: "Развитие",
    text: "После выпуска вы остаётесь частью комьюнити и получаете поддержку.",
  },
];

const advantages = [
  "Практика вместо теории — работаем над вашим реальным продуктом",
  "Доступ к сети инвесторов и партнёров",
  "Прозрачные условия без скрытых комиссий",
  "Поддержка комьюнити даже после завершения программы",
];

export default function AboutPage() {
  return (
    <>
      <Header />
      <main>
        {/* Заголовок + кнопка возврата (сверху) */}
        <section className="relative overflow-hidden">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-brand-50 to-white"
          />
          <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-20">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-medium text-neutral-600 transition-colors hover:text-brand-600"
            >
              <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden>
                <path
                  d="M15 18l-6-6 6-6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              На главную
            </Link>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-neutral-900 sm:text-5xl animate-fade-up">
              О компании{" "}
              <span className="bg-gradient-to-r from-brand-500 to-brand-600 bg-clip-text text-transparent">
                Vibe Venture
              </span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-neutral-600">
              Мы верим, что за большими компаниями стоят люди, которым однажды
              помогли поверить в свою идею. Наша задача — стать такой поддержкой
              для нового поколения основателей.
            </p>
          </div>
        </section>

        {/* Миссия */}
        <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
          <div className="rounded-3xl bg-gradient-to-br from-brand-400 to-brand-600 p-1 shadow-card">
            <div className="rounded-[22px] bg-white p-8 sm:p-12">
              <span className="text-sm font-semibold uppercase tracking-wider text-brand-600">
                Наша миссия
              </span>
              <p className="mt-4 text-2xl font-semibold leading-snug text-neutral-900 sm:text-3xl">
                Помогать основателям превращать идеи в устойчивый бизнес — быстрее,
                увереннее и без лишних барьеров.
              </p>
            </div>
          </div>
        </section>

        {/* История компании */}
        <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
          <div className="text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-brand-600">
              История
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
              Как мы росли
            </h2>
          </div>

          <ol className="mt-12 space-y-6">
            {timeline.map((t) => (
              <li
                key={t.year}
                className="flex gap-5 rounded-2xl border border-neutral-100 bg-white p-6 shadow-card"
              >
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-brand-50 text-base font-bold text-brand-600">
                  {t.year}
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-neutral-900">
                    {t.title}
                  </h3>
                  <p className="mt-1 text-neutral-600">{t.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Этапы работы */}
        <section className="bg-neutral-50 py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <div className="text-center">
              <span className="text-sm font-semibold uppercase tracking-wider text-brand-600">
                Как мы работаем
              </span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
                Этапы работы
              </h2>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2">
              {steps.map((s) => (
                <div
                  key={s.step}
                  className="rounded-2xl border border-neutral-100 bg-white p-7 shadow-card transition-all hover:-translate-y-1 hover:shadow-card-hover"
                >
                  <span className="text-3xl font-extrabold text-brand-500">
                    {s.step}
                  </span>
                  <h3 className="mt-3 text-lg font-semibold text-neutral-900">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-neutral-600">{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Преимущества */}
        <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
          <div className="text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-brand-600">
              Почему мы
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
              Наши преимущества
            </h2>
          </div>

          <ul className="mx-auto mt-10 max-w-2xl space-y-4">
            {advantages.map((item) => (
              <li
                key={item}
                className="flex items-start gap-4 rounded-2xl border border-neutral-100 bg-white p-5 shadow-card"
              >
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-100 text-brand-600">
                  <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4" aria-hidden>
                    <path
                      fillRule="evenodd"
                      d="M16.7 5.3a1 1 0 0 1 0 1.4l-7.5 7.5a1 1 0 0 1-1.4 0L3.3 9.7a1 1 0 0 1 1.4-1.4l3.3 3.3 6.8-6.8a1 1 0 0 1 1.4 0Z"
                      clipRule="evenodd"
                    />
                  </svg>
                </span>
                <span className="text-neutral-700">{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Призыв + кнопка возврата (снизу) */}
        <section className="mx-auto max-w-4xl px-4 pb-20 sm:px-6">
          <div className="flex flex-col items-center gap-6 rounded-3xl border border-neutral-100 bg-white p-10 text-center shadow-card">
            <h2 className="text-2xl font-bold text-neutral-900 sm:text-3xl">
              Готовы начать свой путь?
            </h2>
            <p className="max-w-md text-neutral-600">
              Оставьте заявку на главной странице — мы свяжемся с вами в ближайшие
              дни.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/#form"
                className="rounded-full bg-brand-500 px-8 py-3.5 text-base font-semibold text-white shadow-card transition-all hover:-translate-y-0.5 hover:bg-brand-600 hover:shadow-card-hover"
              >
                Оставить заявку
              </Link>
              <Link
                href="/"
                className="rounded-full border border-neutral-200 bg-white px-8 py-3.5 text-base font-semibold text-neutral-800 transition-all hover:-translate-y-0.5 hover:border-neutral-300 hover:shadow-card"
              >
                Вернуться на главную
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
