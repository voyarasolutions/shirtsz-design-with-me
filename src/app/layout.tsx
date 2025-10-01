import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ShirtSz - Design With Me",
  description: "AI-powered conversational t-shirt designer",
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
