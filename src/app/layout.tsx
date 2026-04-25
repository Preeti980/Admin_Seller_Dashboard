import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SellerHub — Admin Dashboard",
  description: "Professional seller admin dashboard built with Next.js, TypeScript & Tailwind CSS",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
