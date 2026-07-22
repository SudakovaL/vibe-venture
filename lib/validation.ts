import { z } from "zod";

// Допустимые стадии проекта — единый источник для формы и валидации
export const STAGE_OPTIONS = [
  "Идея",
  "Прототип / MVP",
  "Есть продукт",
  "Есть выручка",
  "Масштабирование",
] as const;

// Единая схема заявки. Используется на клиенте (Этап 6) и на сервере (Этап 7).
export const applicationSchema = z.object({
  founderName: z
    .string()
    .trim()
    .min(2, "Имя должно содержать минимум 2 символа")
    .max(80, "Имя слишком длинное"),

  contact: z
    .string()
    .trim()
    .min(1, "Укажите email")
    .email("Введите корректный email"),

  projectName: z
    .string()
    .trim()
    .min(2, "Название должно содержать минимум 2 символа")
    .max(120, "Название слишком длинное"),

  stage: z
    .string()
    .refine((v) => (STAGE_OPTIONS as readonly string[]).includes(v), {
      message: "Выберите стадию",
    }),

  description: z
    .string()
    .trim()
    .min(20, "Описание должно содержать минимум 20 символов")
    .max(2000, "Описание слишком длинное"),

  // Необязательное поле: пустая строка ИЛИ корректный URL
  demoUrl: z
    .union([
      z.literal(""),
      z
        .string()
        .trim()
        .url("Введите корректный URL, например https://example.com"),
    ])
    .optional(),
});

export type ApplicationInput = z.infer<typeof applicationSchema>;

export type FieldErrors = Partial<Record<keyof ApplicationInput, string>>;

// Результат валидации: либо распарсенные данные, либо ошибки по полям
export type ValidationResult =
  | { success: true; data: ApplicationInput }
  | { success: false; errors: FieldErrors };

// Прогоняет данные через схему и возвращает первую ошибку для каждого поля
export function validateApplication(data: unknown): ValidationResult {
  const result = applicationSchema.safeParse(data);
  if (result.success) {
    return { success: true, data: result.data };
  }

  const fieldErrors = result.error.flatten().fieldErrors;
  const errors: FieldErrors = {};
  (Object.keys(fieldErrors) as (keyof ApplicationInput)[]).forEach((key) => {
    const message = fieldErrors[key]?.[0];
    if (message) errors[key] = message;
  });

  return { success: false, errors };
}
