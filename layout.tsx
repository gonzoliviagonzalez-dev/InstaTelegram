import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "InstaTelegram",
  description: "A social app inside Telegram"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
