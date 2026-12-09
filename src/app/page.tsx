import { Categories } from "@/components/categories/Categories";
import { HeroBanner } from "@/components/home/HeroBanner";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.home}>
      <div className={styles.heroFrame}>
        <HeroBanner />
      </div>
      <Categories />
    </main>
  );
}
