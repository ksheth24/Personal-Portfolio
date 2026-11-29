import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Keshav Sheth's Portfolio",
  description: "Portfolio of Keshav Sheth - Software Engineer, Computer Engineer, Previous SWE @ Verizon, Team Lead @ Smart Stadium",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}

