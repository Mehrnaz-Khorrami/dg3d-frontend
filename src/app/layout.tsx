import type { Metadata } from "next";
import { DesktopHeader } from "@/components/layout/DesktopHeader";
import { MobileHeader } from "@/components/layout/MobileHeader";
import "./globals.css";

export const metadata: Metadata = {
  title: "DG3D",
  description: "فروشگاه محصولات چاپ سه‌بعدی DG3D",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fa" dir="rtl">
      <body>
        <div className="site-header" data-site-header>
          <MobileHeader />
          <DesktopHeader />
        </div>
        {children}
      </body>
    </html>
  );
}
