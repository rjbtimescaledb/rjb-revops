import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RJB RevOps",
  description: "Strategic account & revenue operating system",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
          {children}
        </div>
      </body>
    </html>
  );
}
