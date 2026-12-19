import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "GEO Shine | Automotive Care Marketplace",
  description: "Premium automotive care, detailing supplies and wholesale products."
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}