import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vibe Venture — акселератор для стартапов",
  description:
    "Vibe Venture помогает основателям запускать и развивать проекты. Оставьте заявку и получите поддержку.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
