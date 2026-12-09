import Image from "next/image";
import Link from "next/link";
import styles from "./categories.module.css";
import ArrowUpLeft from "lucide-react/icons/arrow-up-left";

type CategoryCardProps = {
  title: string;
  url: string;
  image: string;
  sizes: string;
  lightingTarget: boolean;
};

export function CategoryCard({ title, url, image, sizes, lightingTarget }: CategoryCardProps) {
  return (
    <Link href={url} className={styles.card}>
      <div className={styles.media} data-lighting-target={lightingTarget ? "" : undefined}>
        <Image
          src={image}
          alt=""
          fill
          sizes={sizes}
          className={styles.image}
        />
      </div>
      <div className={styles.cardFooter}>
        <div className={styles.title}>{title}</div>
        <ArrowUpLeft aria-hidden="true" />
      </div>
    </Link>
  );
}
