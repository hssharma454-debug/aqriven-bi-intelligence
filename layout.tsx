import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AQRIVEN BI Intelligence",
  description: "Business intelligence for small and medium businesses.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen font-sans antialiased">{children}</body>
    </html>
  );
}
