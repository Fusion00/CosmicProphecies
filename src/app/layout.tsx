import type { Metadata } from "next";
import "./globals.css";
import PublicLayout from "./AppBar/PublicLayout";

export const metadata: Metadata = {
  title: "Cosmic Prophecies",
  description: "In tune with universe",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className="antialiased"
        suppressHydrationWarning
      >
        <PublicLayout>
        {children}
        </PublicLayout>
        
      </body>
    </html>
  );
}
