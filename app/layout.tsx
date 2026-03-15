import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ESG治理商城 | ESG Governance Mall",
  description: "绿色可持续电商原型",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh" suppressHydrationWarning>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
