import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Barber Management Dashboard",
  description: "Minimalist barber shop scheduling and calendar dashboard"
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-slate-900">
        {children}
      </body>
    </html>
  );
}

