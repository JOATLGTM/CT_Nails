import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CT Nails | Premium Nail Salon",
  description: "Experience luxury nail care at CT Nails. Book your manicure, pedicure, gel nails, acrylics, and custom nail art. Professional service in a serene, modern environment.",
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
