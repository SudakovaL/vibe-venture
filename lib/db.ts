import Database from "better-sqlite3";
import path from "node:path";
import type { ApplicationInput } from "@/lib/validation";
import type { Application } from "@/lib/types";

// Файл базы данных в корне проекта
const DB_PATH = path.join(process.cwd(), "database.db");

// Синглтон соединения. В dev-режиме Next перезагружает модули (hot reload),
// поэтому храним подключение в globalThis, чтобы не открывать файл повторно.
const globalForDb = globalThis as unknown as {
  __vibeDb?: Database.Database;
};

function createConnection(): Database.Database {
  const db = new Database(DB_PATH);
  db.pragma("foreign_keys = ON");

  // Автоматическое создание таблицы при первом обращении
  db.exec(`
    CREATE TABLE IF NOT EXISTS applications (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      founderName TEXT    NOT NULL,
      contact     TEXT    NOT NULL,
      projectName TEXT    NOT NULL,
      stage       TEXT    NOT NULL,
      description TEXT    NOT NULL,
      demoUrl     TEXT,
      createdAt   TEXT    NOT NULL DEFAULT (datetime('now'))
    );
  `);

  return db;
}

// Возвращает единое соединение с БД (создаёт при первом вызове)
export function getDb(): Database.Database {
  if (!globalForDb.__vibeDb) {
    globalForDb.__vibeDb = createConnection();
  }
  return globalForDb.__vibeDb;
}

// Сохраняет заявку и возвращает созданную запись
export function insertApplication(data: ApplicationInput): Application {
  const db = getDb();
  const stmt = db.prepare(`
    INSERT INTO applications
      (founderName, contact, projectName, stage, description, demoUrl)
    VALUES
      (@founderName, @contact, @projectName, @stage, @description, @demoUrl)
  `);

  const info = stmt.run({
    founderName: data.founderName,
    contact: data.contact,
    projectName: data.projectName,
    stage: data.stage,
    description: data.description,
    demoUrl: data.demoUrl ? data.demoUrl : null,
  });

  const created = getApplicationById(Number(info.lastInsertRowid));
  if (!created) {
    throw new Error("Не удалось получить сохранённую заявку");
  }
  return created;
}

// Возвращает одну заявку по id
export function getApplicationById(id: number): Application | undefined {
  const db = getDb();
  return db
    .prepare("SELECT * FROM applications WHERE id = ?")
    .get(id) as Application | undefined;
}

// Возвращает все заявки (новые сверху)
export function getApplications(): Application[] {
  const db = getDb();
  return db
    .prepare("SELECT * FROM applications ORDER BY id DESC")
    .all() as Application[];
}
