"use client";

import { useState } from "react";
import Field from "@/components/ui/Field";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Select from "@/components/ui/Select";
import Button from "@/components/ui/Button";
import {
  STAGE_OPTIONS,
  validateApplication,
  type FieldErrors,
} from "@/lib/validation";

type FormState = {
  founderName: string;
  contact: string;
  projectName: string;
  stage: string;
  description: string;
  demoUrl: string;
};

const emptyForm: FormState = {
  founderName: "",
  contact: "",
  projectName: "",
  stage: "",
  description: "",
  demoUrl: "",
};

export default function ApplicationForm() {
  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    // Убираем ошибку поля, как только пользователь его правит
    setErrors((prev) => (prev[key] ? { ...prev, [key]: undefined } : prev));
  }

  async function submit() {
    setServerError(null);

    // Клиентская валидация на общей Zod-схеме (та же, что и на сервере)
    const result = validateApplication(form);
    if (!result.success) {
      setErrors(result.errors);
      return;
    }
    setErrors({});

    // Реальная отправка на API → сервер валидирует и сохраняет в SQLite
    setLoading(true);
    try {
      const res = await fetch("/api/application", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(result.data),
      });
      const json = await res.json().catch(() => null);

      if (res.ok && json?.ok) {
        setSubmitted(true);
        return;
      }

      // Серверная валидация вернула ошибки по полям
      if (res.status === 400 && json?.errors) {
        setErrors(json.errors as FieldErrors);
        return;
      }

      // Прочие ошибки сервера
      setServerError(
        json?.message ?? "Не удалось отправить заявку. Попробуйте ещё раз.",
      );
    } catch {
      setServerError(
        "Проблема с соединением. Проверьте интернет и попробуйте снова.",
      );
    } finally {
      setLoading(false);
    }
  }

  function resetForm() {
    setForm(emptyForm);
    setErrors({});
    setServerError(null);
    setSubmitted(false);
  }

  return (
    <section id="form" className="bg-neutral-50 py-20">
      <div className="mx-auto max-w-2xl px-4 sm:px-6">
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-brand-600">
            Заявка
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
            Расскажите о своём проекте
          </h2>
          <p className="mt-4 text-lg text-neutral-600">
            Заполните форму — мы свяжемся с вами в течение нескольких дней.
          </p>
        </div>

        <div className="mt-12 rounded-3xl border border-neutral-100 bg-white p-6 shadow-card sm:p-10">
          {submitted ? (
            <div className="flex flex-col items-center py-8 text-center animate-fade-in">
              <div className="grid h-16 w-16 place-items-center rounded-full bg-brand-100 text-brand-600">
                <svg viewBox="0 0 24 24" fill="none" className="h-8 w-8">
                  <path
                    d="m5 13 4 4L19 7"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h3 className="mt-5 text-xl font-bold text-neutral-900">
                Спасибо! Заявка отправлена
              </h3>
              <p className="mt-2 text-neutral-600">
                Мы получили вашу заявку и скоро свяжемся с вами.
              </p>
              <button
                type="button"
                onClick={resetForm}
                className="mt-6 rounded-full border border-neutral-200 px-6 py-2.5 text-sm font-semibold text-neutral-800 transition-colors hover:border-neutral-300"
              >
                Отправить ещё одну
              </button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void submit();
              }}
              className="space-y-5"
              noValidate
            >
              {serverError && (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600 animate-fade-in"
                >
                  <svg viewBox="0 0 20 20" fill="currentColor" className="mt-0.5 h-4 w-4 shrink-0" aria-hidden>
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm-1-5a1 1 0 1 0 2 0V9a1 1 0 1 0-2 0v4Zm1-8a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {serverError}
                </div>
              )}
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Имя" htmlFor="founderName" required error={errors.founderName}>
                  <Input
                    id="founderName"
                    type="text"
                    value={form.founderName}
                    onChange={(e) => update("founderName", e.target.value)}
                    placeholder="Анна Иванова"
                    hasError={!!errors.founderName}
                    aria-invalid={!!errors.founderName}
                    disabled={loading}
                  />
                </Field>

                <Field label="Email" htmlFor="contact" required error={errors.contact}>
                  <Input
                    id="contact"
                    type="email"
                    value={form.contact}
                    onChange={(e) => update("contact", e.target.value)}
                    placeholder="anna@example.com"
                    hasError={!!errors.contact}
                    aria-invalid={!!errors.contact}
                    disabled={loading}
                  />
                </Field>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Название проекта" htmlFor="projectName" required error={errors.projectName}>
                  <Input
                    id="projectName"
                    type="text"
                    value={form.projectName}
                    onChange={(e) => update("projectName", e.target.value)}
                    placeholder="My Startup"
                    hasError={!!errors.projectName}
                    aria-invalid={!!errors.projectName}
                    disabled={loading}
                  />
                </Field>

                <Field label="Стадия" htmlFor="stage" required error={errors.stage}>
                  <Select
                    id="stage"
                    value={form.stage}
                    onChange={(e) => update("stage", e.target.value)}
                    hasError={!!errors.stage}
                    aria-invalid={!!errors.stage}
                    disabled={loading}
                  >
                    <option value="" disabled>
                      Выберите стадию
                    </option>
                    {STAGE_OPTIONS.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </Select>
                </Field>
              </div>

              <Field label="Описание" htmlFor="description" required error={errors.description}>
                <Textarea
                  id="description"
                  value={form.description}
                  onChange={(e) => update("description", e.target.value)}
                  placeholder="Коротко расскажите, что вы делаете и какую проблему решаете"
                  rows={4}
                  hasError={!!errors.description}
                  aria-invalid={!!errors.description}
                  disabled={loading}
                />
              </Field>

              <Field
                label="Demo URL"
                htmlFor="demoUrl"
                hint="(необязательно)"
                error={errors.demoUrl}
              >
                <Input
                  id="demoUrl"
                  type="url"
                  value={form.demoUrl}
                  onChange={(e) => update("demoUrl", e.target.value)}
                  placeholder="https://my-startup.com"
                  hasError={!!errors.demoUrl}
                  aria-invalid={!!errors.demoUrl}
                  disabled={loading}
                />
              </Field>

              <Button type="submit" loading={loading} className="w-full">
                {loading ? "Отправка…" : "Отправить заявку"}
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
