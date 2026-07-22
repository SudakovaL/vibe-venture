import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-neutral-100 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row md:items-start">
          <div className="max-w-xs text-center md:text-left">
            <Link href="/" className="inline-flex items-center gap-2 text-lg font-bold">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-brand-400 to-brand-600 text-white">
                V
              </span>
              Vibe <span className="text-brand-500">Venture</span>
            </Link>
            <p className="mt-3 text-sm text-neutral-500">
              Акселератор, который помогает основателям запускать и развивать
              стартапы.
            </p>
          </div>

          <nav className="flex flex-col items-center gap-3 text-sm text-neutral-600 md:items-start">
            <span className="font-semibold text-neutral-900">Навигация</span>
            <a href="#about" className="transition-colors hover:text-brand-600">
              О проекте
            </a>
            <a href="#benefits" className="transition-colors hover:text-brand-600">
              Преимущества
            </a>
            <a href="#faq" className="transition-colors hover:text-brand-600">
              Вопросы
            </a>
            <Link href="/about" className="transition-colors hover:text-brand-600">
              О нас
            </Link>
          </nav>

          <div className="flex flex-col items-center gap-3 text-sm text-neutral-600 md:items-start">
            <span className="font-semibold text-neutral-900">Связь</span>
            <a href="mailto:hello@vibeventure.example" className="transition-colors hover:text-brand-600">
              hello@vibeventure.example
            </a>
            <a href="#form" className="transition-colors hover:text-brand-600">
              Оставить заявку
            </a>
          </div>
        </div>

        <div className="mt-10 border-t border-neutral-100 pt-6 text-center text-sm text-neutral-400">
          © 2026 Vibe Venture. Все права защищены.
        </div>
      </div>
    </footer>
  );
}
