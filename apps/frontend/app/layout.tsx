import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "30 Days Later",
  description: "Visualize your future based on your daily routines",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-gray-950">
        {children}
      </body>
    </html>
  );
}
