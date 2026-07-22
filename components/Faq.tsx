"use client";

import { useState } from "react";

type QA = { question: string; answer: string };

const faqs: QA[] = [
  {
    question: "На какой стадии можно подавать заявку?",
    answer:
      "На любой — от идеи до масштабирования. Мы подбираем программу под конкретный этап вашего проекта.",
  },
  {
    question: "Сколько стоит участие?",
    answer:
      "Участие в базовой программе бесплатное. Условия по инвестициям обсуждаются индивидуально и всегда прозрачны.",
  },
  {
    question: "Нужен ли готовый продукт?",
    answer:
      "Нет. Достаточно чёткой идеи и желания её реализовать. Наличие прототипа или MVP будет плюсом, но не является обязательным.",
  },
  {
    question: "Сколько длится программа?",
    answer:
      "Основной трек рассчитан на 12 недель, но поддержка комьюнити и менторов доступна и после завершения.",
  },
  {
    question: "Как быстро вы отвечаете на заявку?",
    answer:
      "Обычно мы связываемся в течение 3–5 рабочих дней после получения заявки.",
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
      <div className="text-center">
        <span className="text-sm font-semibold uppercase tracking-wider text-brand-600">
          Вопросы и ответы
        </span>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
          Частые вопросы
        </h2>
      </div>

      <div className="mt-12 space-y-4">
        {faqs.map((faq, i) => {
          const isOpen = openIndex === i;
          return (
            <div
              key={faq.question}
              className="overflow-hidden rounded-2xl border border-neutral-100 bg-white shadow-card"
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : i)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
              >
                <span className="font-semibold text-neutral-900">
                  {faq.question}
                </span>
                <span
                  className={`grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-600 transition-transform duration-300 ${
                    isOpen ? "rotate-45" : ""
                  }`}
                  aria-hidden
                >
                  <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4">
                    <path
                      d="M12 5v14M5 12h14"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </button>
              <div
                className={`grid transition-all duration-300 ease-in-out ${
                  isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="px-6 pb-5 text-neutral-600">{faq.answer}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
