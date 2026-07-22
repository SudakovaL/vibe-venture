# Vibe Venture

Лендинг акселератора для стартапов с формой подачи заявок. Заявки валидируются
на клиенте и на сервере, сохраняются в SQLite и выгружаются в CSV.

## Возможности

- Адаптивный лендинг: Hero, About, Benefits, FAQ, форма, футер.
- Отдельная страница «О нас» (`/about`).
- Форма заявки с клиентской и серверной валидацией (общая Zod-схема).
- API Route `POST /api/application` — приём, проверка и сохранение заявки.
- Хранение в SQLite напрямую через `better-sqlite3` (без ORM).
- Экспорт заявок в CSV.

## Стек

- **Next.js** (App Router)
- **React**
- **TypeScript**
- **Tailwind CSS**
- **Node.js**
- **SQLite** — напрямую через `better-sqlite3`
- **Zod** — валидация

Без Prisma, ORM, PostgreSQL, MongoDB, Firebase и Supabase.

## Структура проекта

```
vibe-venture/
├── app/
│   ├── api/
│   │   └── application/
│   │       └── route.ts        # POST /api/application (валидация + сохранение)
│   ├── about/
│   │   └── page.tsx            # страница «О нас»
│   ├── globals.css            # глобальные стили + Tailwind
│   ├── layout.tsx             # корневой layout
│   └── page.tsx               # главная (лендинг)
├── components/
│   ├── ui/                    # переиспользуемые поля формы
│   │   ├── Button.tsx
│   │   ├── Field.tsx
│   │   ├── Input.tsx
│   │   ├── Select.tsx
│   │   └── Textarea.tsx
│   ├── About.tsx
│   ├── ApplicationForm.tsx    # форма заявки (клиентская валидация + fetch)
│   ├── Benefits.tsx
│   ├── Faq.tsx
│   ├── Footer.tsx
│   ├── Header.tsx
│   └── Hero.tsx
├── lib/
│   ├── db.ts                  # подключение SQLite, создание таблицы, save/get
│   ├── types.ts               # тип записи Application
│   └── validation.ts          # Zod-схема (общая для клиента и сервера)
├── scripts/
│   └── export-csv.js          # экспорт заявок в CSV
├── public/
├── database.db                # база SQLite (создаётся автоматически)
├── exports/                   # выгрузки CSV (создаётся скриптом)
├── package.json
├── tsconfig.json
├── next.config.mjs
├── tailwind.config.ts
├── postcss.config.mjs
├── .eslintrc.json
└── .gitignore
```

`database.db` и `exports/` создаются автоматически и не хранятся в git.

## Требования

- **Node.js 20 LTS** (рекомендуется).
- `better-sqlite3` — нативный модуль. Под Node 20 LTS ставится с готовым
  бинарником (компиляция не нужна). Под более новые версии Node бинарник может
  отсутствовать — тогда для сборки понадобятся инструменты компиляции
  (см. раздел про свою ОС).

## Установка

### macOS

```bash
# 1. Установите Node.js 20 LTS (например, через nvm)
nvm install 20
nvm use 20

# 2. Перейдите в папку проекта и установите зависимости
cd vibe-venture
npm install
```

Если `better-sqlite3` попытается собираться из исходников, установите Command
Line Tools: `xcode-select --install`.

### Windows

```powershell
# 1. Установите Node.js 20 LTS (nvm-windows или установщик с nodejs.org)

# 2. Перейдите в папку проекта и установите зависимости
cd vibe-venture
npm install
```

Если `better-sqlite3` не находит готовый бинарник и пытается компилироваться,
установите Python 3 и «Visual Studio Build Tools» (workload «Desktop development
with C++»). Проще — использовать именно Node.js 20 LTS, где сборка не требуется.

## Запуск

```bash
# Режим разработки (http://localhost:3000)
npm run dev

# Продакшн-сборка и запуск
npm run build
npm run start

# Проверка ESLint
npm run lint
```

## Экспорт в CSV

Выгружает все заявки из `database.db` в `exports/applications.csv`:

```bash
npm run export:csv
```

- Папка `exports/` и файл создаются автоматически.
- При пустой базе создаётся CSV только с заголовками.
- Значения экранируются по правилам CSV; в начало файла добавляется BOM, чтобы
  Excel корректно открывал кириллицу.

## API

### `POST /api/application`

Тело запроса (JSON):

| Поле | Тип | Обязательное | Правило |
|---|---|---|---|
| `founderName` | string | да | мин. 2 символа |
| `contact` | string | да | формат email |
| `projectName` | string | да | мин. 2 символа |
| `stage` | string | да | из списка стадий |
| `description` | string | да | мин. 20 символов |
| `demoUrl` | string | нет | пусто или корректный URL |

Ответы:

- `201` — `{ "ok": true, "id": <number> }`
- `400` — `{ "ok": false, "errors": { <поле>: "<сообщение>" } }`
- `400` — `{ "ok": false, "message": "Некорректный JSON в теле запроса" }`
- `500` — `{ "ok": false, "message": "Внутренняя ошибка сервера" }`

## База данных

SQLite, таблица `applications` создаётся автоматически при первом обращении:

| Поле | Тип | Описание |
|---|---|---|
| `id` | INTEGER PK AUTOINCREMENT | идентификатор |
| `founderName` | TEXT NOT NULL | имя |
| `contact` | TEXT NOT NULL | email |
| `projectName` | TEXT NOT NULL | название проекта |
| `stage` | TEXT NOT NULL | стадия |
| `description` | TEXT NOT NULL | описание |
| `demoUrl` | TEXT | ссылка на demo (может быть пустой) |
| `createdAt` | TEXT NOT NULL | дата создания (заполняется БД) |
