import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ClinicAgent AI | Module Screens Demo",
  description: "Agentic AI workflow modules for small medical practices.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
