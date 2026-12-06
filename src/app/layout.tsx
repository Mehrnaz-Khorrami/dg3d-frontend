import type { Metadata } from "next";
import { DesktopHeader } from "@/components/layout/desktop-header";
import { MobileHeader } from "@/components/layout/mobile-header";
import "./globals.css";

export const metadata: Metadata = {
  title: "DG3D",
  description: "فروشگاه محصولات چاپ سه‌بعدی DG3D",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fa" dir="rtl">
      <body>
        <MobileHeader />
        <DesktopHeader />
        {children}
      </body>
    </html>
  );
}
