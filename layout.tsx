import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ORVÉ — Your imagination, in form.",
  description: "An AI-powered fashion design studio for independent creators and emerging labels."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
