import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DispatchFlow | Home Service Management",
  description: "Simple dispatch and booking for HVAC, garage door, and home repair businesses in high-demand markets.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50">{children}</body>
    </html>
  );
}
