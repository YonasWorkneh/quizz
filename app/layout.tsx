import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Arduino Trivia Challenge | Classroom 2-Player Game",
  description:
    "Interactive two-player Arduino programming classroom trivia game show.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased light">
      <body className="min-h-full flex flex-col bg-[#f5f7fb] text-slate-900 selection:bg-indigo-100 selection:text-indigo-900">
        {children}
      </body>
    </html>
  );
}
