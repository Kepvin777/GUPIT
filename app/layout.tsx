import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dusun Gupit | Guyub, Tumbuh, Lestari",
  description:
    "Portal resmi Dusun Gupit - informasi warga, layanan publik, potensi desa, dan kabar terkini.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
