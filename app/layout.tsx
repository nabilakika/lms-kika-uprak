import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "E-Learning System",
  description: "Sistem E-Learning Sekolah",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className="h-full">
      <body className="min-h-full">{children}</body>
    </html>
  );
}