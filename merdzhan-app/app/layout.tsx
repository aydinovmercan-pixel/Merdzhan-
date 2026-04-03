import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "АгроИнвест БГ – AI Асистент за Земеделски Имоти в България",
  description: "Умна платформа за инвестиции в земеделски земи и имоти в България. AI асистент, пазарни данни, калкулатор за доходност.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="bg" className="h-full">
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}
