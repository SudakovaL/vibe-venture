import { NextResponse } from "next/server";
import { validateApplication } from "@/lib/validation";
import { insertApplication } from "@/lib/db";

// POST /api/application — приём заявки: валидация + JSON-ответ
export async function POST(request: Request) {
  // 1. Разбор тела запроса
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Некорректный JSON в теле запроса" },
      { status: 400 },
    );
  }

  // 2. Серверная валидация (та же схема, что и на клиенте)
  const result = validateApplication(body);
  if (!result.success) {
    return NextResponse.json(
      { ok: false, errors: result.errors },
      { status: 400 },
    );
  }

  // 3. Сохранение в SQLite и ответ
  try {
    const created = insertApplication(result.data);
    return NextResponse.json(
      { ok: true, id: created.id },
      { status: 201 },
    );
  } catch (error) {
    console.error("Ошибка сохранения заявки:", error);
    return NextResponse.json(
      { ok: false, message: "Внутренняя ошибка сервера" },
      { status: 500 },
    );
  }
}
