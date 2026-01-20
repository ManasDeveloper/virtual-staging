import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Virtual Staging",
  description: "Transform your interior spaces with AI-powered design",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
