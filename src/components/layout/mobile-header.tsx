import Image from "next/image";
import GridLinesHorizontal from "lucide-react/icons/grid-lines-horizontal";
import ShoppingBag from "lucide-react/icons/shopping-bag";
import UserRound from "lucide-react/icons/user-round";
import styles from "./mobile-header.module.css";

export function MobileHeader() {
  return (
    <header className={styles.header}>
      <GridLinesHorizontal
        className={styles.menuIcon}
        size={22}
        strokeWidth={1.5}
        aria-hidden="true"
      />
      <Image
        className={styles.brand}
        src="/images/ddg3d-logo.webp"
        alt="DG3D"
        width={560}
        height={115}
        unoptimized
      />
      <span className={styles.icons} aria-hidden="true">
        <ShoppingBag size={22} strokeWidth={1.5} />
        <UserRound size={22} strokeWidth={1.5} />
      </span>
    </header>
  );
}
