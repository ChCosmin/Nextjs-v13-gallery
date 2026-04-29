import type { Metadata } from "next";
import "./globals.css";
import Navbar from "./components/Navbar";

//revalidate after 1h to show new content insted of same cached one
export const revalidate = 3600; 

export const metadata: Metadata = {
  title: "Next.js Image Gallery",
  description: "Image gallery built with nextjs v13",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="max-w-6xl mx-auto">
          {children}
        </main>
      </body>
    </html>
  );
}
