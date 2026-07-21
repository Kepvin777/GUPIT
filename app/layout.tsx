import type { Metadata, Viewport } from "next";
import "./globals.css";
import PwaRegister from "./PwaRegister";

export const metadata: Metadata = {
  title: "Dusun Gupit | Guyub, Tumbuh, Lestari",
  description:
    "Portal resmi Dusun Gupit - informasi warga, layanan publik, potensi desa, dan kabar terkini.",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: "Dusun Gupit",
    statusBarStyle: "black-translucent",
  },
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
      <body><PwaRegister />{children}</body>
    </html>
  );
}
