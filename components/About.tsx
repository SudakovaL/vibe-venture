export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <span className="text-sm font-semibold uppercase tracking-wider text-brand-600">
            О проекте
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
            Акселератор, который растёт вместе с тобой
          </h2>
          <p className="mt-6 text-lg text-neutral-600">
            Vibe Venture — это программа поддержки ранних стартапов. Мы работаем с
            основателями на любой стадии: от первой идеи до масштабирования.
          </p>
          <p className="mt-4 text-neutral-600">
            Вместо сухих лекций — практика, живые менторы и доступ к сети
            инвесторов. Ты фокусируешься на продукте, а мы помогаем со всем
            остальным: стратегией, наймом, привлечением капитала и выходом на
            рынок.
          </p>

          <ul className="mt-8 space-y-3">
            {[
              "Индивидуальный трек под твой проект",
              "Прозрачные условия без скрытых комиссий",
              "Поддержка даже после завершения программы",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-100 text-brand-600">
                  <svg
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    className="h-3.5 w-3.5"
                    aria-hidden
                  >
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
        </div>

        <div className="relative">
          <div className="rounded-3xl bg-gradient-to-br from-brand-400 to-brand-600 p-1 shadow-card">
            <div className="rounded-[22px] bg-white p-8">
              <div className="space-y-6">
                {[
                  { step: "01", title: "Заявка", text: "Расскажи о проекте за 3 минуты" },
                  { step: "02", title: "Отбор", text: "Мы изучаем идею и связываемся с тобой" },
                  { step: "03", title: "Программа", text: "Менторство, ресурсы и запуск" },
                ].map((s) => (
                  <div key={s.step} className="flex items-center gap-4">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand-50 text-lg font-bold text-brand-600">
                      {s.step}
                    </span>
                    <div>
                      <p className="font-semibold text-neutral-900">{s.title}</p>
                      <p className="text-sm text-neutral-500">{s.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
