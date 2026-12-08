import Image from "next/image";
import Search from "lucide-react/icons/search";
import ShoppingBag from "lucide-react/icons/shopping-bag";
import UserRound from "lucide-react/icons/user-round";
import styles from "./desktop-header.module.css";

export function DesktopHeader() {
  return (
    <header className={styles.header}>
      <Image
        className={styles.brand}
        src="/images/ddg3d-logo.webp"
        alt="DG3D"
        width={560}
        height={115}
        unoptimized
      />

      <ul className={styles.items}>
        <li>تماس با ما</li>
        <li>درباره ما</li>
        <li>خرید</li>
      </ul>

      <div className={styles.icons} aria-hidden="true">
        <ShoppingBag size={22} strokeWidth={1.5} />
        <UserRound size={22} strokeWidth={1.5} />
        <Search size={22} strokeWidth={1.5} />
      </div>
    </header>
  );
}
