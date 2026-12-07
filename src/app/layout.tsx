import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EduMatch — Ирээдүйгээ нээ",
  description: "Өөрийгөө таньж, өөрт тохирох мэргэжлийн чиглэлээ олоорой.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="mn">
      <body>{children}</body>
    </html>
  );
}
