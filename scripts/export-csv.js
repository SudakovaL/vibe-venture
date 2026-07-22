// Экспорт заявок из SQLite в CSV.
// Запуск: npm run export:csv  (под Node 20, где собран better-sqlite3)

const path = require("node:path");
const fs = require("node:fs");
const Database = require("better-sqlite3");

const ROOT = process.cwd();
const DB_PATH = path.join(ROOT, "database.db");
const EXPORT_DIR = path.join(ROOT, "exports");
const CSV_PATH = path.join(EXPORT_DIR, "applications.csv");

// Порядок колонок в CSV
const COLUMNS = [
  "id",
  "founderName",
  "contact",
  "projectName",
  "stage",
  "description",
  "demoUrl",
  "createdAt",
];

// Экранирование значения по правилам CSV (RFC 4180)
function escapeCsv(value) {
  if (value === null || value === undefined) return "";
  const str = String(value);
  if (/[",\r\n]/.test(str)) {
    return '"' + str.replace(/"/g, '""') + '"';
  }
  return str;
}

function rowsToCsv(rows) {
  const header = COLUMNS.join(",");
  const body = rows.map((row) =>
    COLUMNS.map((col) => escapeCsv(row[col])).join(","),
  );
  return [header, ...body].join("\r\n") + "\r\n";
}

function readRows() {
  // Пустая база: файла нет — вернём пустой список (CSV будет только с заголовками)
  if (!fs.existsSync(DB_PATH)) {
    console.log("База данных не найдена — экспортирую пустой CSV (только заголовки).");
    return [];
  }

  const db = new Database(DB_PATH, { readonly: true, fileMustExist: true });
  try {
    // Таблицы может ещё не быть (базу ни разу не заполняли)
    const tableExists = db
      .prepare(
        "SELECT name FROM sqlite_master WHERE type = 'table' AND name = 'applications'",
      )
      .get();

    if (!tableExists) {
      console.log("Таблица applications отсутствует — экспортирую пустой CSV.");
      return [];
    }

    return db
      .prepare(`SELECT ${COLUMNS.join(", ")} FROM applications ORDER BY id`)
      .all();
  } finally {
    db.close();
  }
}

function main() {
  try {
    // Создаём папку exports, если её нет
    fs.mkdirSync(EXPORT_DIR, { recursive: true });

    const rows = readRows();
    const csv = rowsToCsv(rows);

    // ﻿ (BOM) — чтобы Excel корректно читал UTF-8 (кириллицу)
    fs.writeFileSync(CSV_PATH, "﻿" + csv, "utf8");

    console.log(`Экспортировано записей: ${rows.length}`);
    console.log(`Файл: ${CSV_PATH}`);
  } catch (error) {
    console.error("Ошибка экспорта CSV:", error.message);
    process.exit(1);
  }
}

main();
