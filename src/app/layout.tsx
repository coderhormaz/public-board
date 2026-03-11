import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Public Address Board",
  description: "Share your name and address — visible to everyone.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50">
        <header className="bg-white border-b border-slate-200 shadow-sm">
          <div className="max-w-3xl mx-auto px-4 py-4 flex items-center gap-3">
            <span className="text-2xl">📋</span>
            <div>
              <h1 className="text-xl font-bold text-slate-800">
                Public Address Board
              </h1>
              <p className="text-xs text-slate-500">
                Anyone can add — everything is visible to everyone
              </p>
            </div>
          </div>
        </header>
        <main className="max-w-3xl mx-auto px-4 py-8">{children}</main>
        <footer className="text-center py-6 text-slate-400 text-sm">
          Built with Next.js + Neon PostgreSQL
        </footer>
      </body>
    </html>
  );
}
