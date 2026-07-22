type Benefit = {
  title: string;
  text: string;
  icon: React.ReactNode;
};

const benefits: Benefit[] = [
  {
    title: "Менторство",
    text: "Опытные предприниматели и эксперты помогают на каждом шаге.",
    icon: (
      <path d="M12 14c3.3 0 6 2.2 6 5v1H6v-1c0-2.8 2.7-5 6-5Zm0-2a4 4 0 1 1 0-8 4 4 0 0 1 0 8Z" />
    ),
  },
  {
    title: "Инвестиции",
    text: "Доступ к сети инвесторов и помощь в привлечении капитала.",
    icon: (
      <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm1 15h-2v-1.1a3 3 0 0 1-2-2.8h2c0 .6.7 1 1 1s1-.4 1-1-.5-.8-1.6-1.1C10.1 11.6 9 11 9 9.5A3 3 0 0 1 11 6.6V5.5h2v1.1a3 3 0 0 1 2 2.8h-2c0-.6-.7-1-1-1s-1 .4-1 1 .5.8 1.6 1.1C13.9 11 15 11.6 15 13.1A3 3 0 0 1 13 15.9V17Z" />
    ),
  },
  {
    title: "Комьюнити",
    text: "Сообщество основателей, где всегда помогут и поддержат.",
    icon: (
      <path d="M16 13c2.7 0 5 1.8 5 4v1h-4v-1c0-1.5-.6-2.9-1.7-3.9.2 0 .5-.1.7-.1ZM8 13c.2 0 .5 0 .7.1A5.9 5.9 0 0 0 7 17v1H3v-1c0-2.2 2.3-4 5-4Zm4 0c2.2 0 4 1.8 4 4v1H8v-1c0-2.2 1.8-4 4-4Zm4-2a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5ZM8 11a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Zm4-1a3 3 0 1 1 0-6 3 3 0 0 1 0 6Z" />
    ),
  },
  {
    title: "Быстрый запуск",
    text: "Готовые процессы и ресурсы, чтобы стартовать без задержек.",
    icon: (
      <path d="M13 2 4.5 13H11l-1 9 8.5-11H12l1-9Z" />
    ),
  },
  {
    title: "Экспертиза",
    text: "Юристы, маркетологи и продуктологи на связи, когда нужно.",
    icon: (
      <path d="M12 2 3 6v6c0 5 3.8 9 9 10 5.2-1 9-5 9-10V6l-9-4Zm-1 13-3-3 1.4-1.4L11 12.2l4.6-4.6L17 9l-6 6Z" />
    ),
  },
  {
    title: "Нетворкинг",
    text: "Мероприятия и знакомства, которые открывают новые двери.",
    icon: (
      <path d="M17 11a5 5 0 0 0-4-4.9V4a1 1 0 1 0-2 0v2.1A5 5 0 0 0 7 11v4l-2 2v1h14v-1l-2-2v-4Zm-5 10a2 2 0 0 0 2-2h-4a2 2 0 0 0 2 2Z" />
    ),
  },
];

export default function Benefits() {
  return (
    <section id="benefits" className="bg-neutral-50 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-brand-600">
            Преимущества
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
            Всё, что нужно для роста
          </h2>
          <p className="mt-4 text-lg text-neutral-600">
            Мы собрали ключевые ресурсы в одной программе, чтобы ты не тратил
            время на поиск.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((b) => (
            <div
              key={b.title}
              className="group rounded-2xl border border-neutral-100 bg-white p-7 shadow-card transition-all hover:-translate-y-1 hover:shadow-card-hover"
            >
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-500 group-hover:text-white">
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6" aria-hidden>
                  {b.icon}
                </svg>
              </div>
              <h3 className="mt-5 text-lg font-semibold text-neutral-900">
                {b.title}
              </h3>
              <p className="mt-2 text-neutral-600">{b.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
