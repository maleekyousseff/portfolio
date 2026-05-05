import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Value — Designer & Front-end Engineer",
  description: "Independent designer building brands and products that look good and work well.",
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body>{children}</body></html>);
}
