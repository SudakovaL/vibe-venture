import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-neutral-100 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-brand-400 to-brand-600 text-white">
            V
          </span>
          Vibe <span className="text-brand-500">Venture</span>
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium text-neutral-600 md:flex">
          <a href="#about" className="transition-colors hover:text-neutral-900">
            О проекте
          </a>
          <a href="#benefits" className="transition-colors hover:text-neutral-900">
            Преимущества
          </a>
          <a href="#faq" className="transition-colors hover:text-neutral-900">
            Вопросы
          </a>
          <Link href="/about" className="transition-colors hover:text-neutral-900">
            О нас
          </Link>
        </nav>

        <a
          href="#form"
          className="rounded-full bg-brand-500 px-5 py-2 text-sm font-semibold text-white shadow-card transition-all hover:bg-brand-600 hover:shadow-card-hover"
        >
          Оставить заявку
        </a>
      </div>
    </header>
  );
}
