import ArrowUpLeft from "lucide-react/icons/arrow-up-left";
import styles from "./categories.module.css";
import { CategoryCard } from "./CategoryCard";

const desktopImageSize = "(min-width: 48rem) calc((100vw - 200px - 4rem) / 3)";

export function Categories() {
  const categories = [
    {
      id: 1,
      title: "روشنایی",
      url: "/categories/lighting",
      image: "/images/wave-mobile-on.webp",
    },
    {
      id: 2,
      title: "دکور",
      url: "/categories/decor",
      image: "/images/decore.webp",
    },
    {
      id: 3,
      title: "جاکلیدی",
      url: "/categories/keychain",
      image: "/images/keychain.webp",
    },
  ];

  return (
    <section
      id="collections"
      aria-labelledby="categories-title"
      className={styles.categories}
      tabIndex={-1}
    >
      <div className={styles.categoriesHeaderSlot}>
        <div className={styles.categoriesHeader} data-collections-header>
          <h2 id="categories-title" className={styles.categoriesTitle}>
            کالکشن‌ها
          </h2>
          <div className={styles.viewAll}>
            مشاهده همه
            <ArrowUpLeft aria-hidden="true" />
          </div>
        </div>
      </div>
      <ul className={styles.grid} role="list">
        {categories.map(({ id, title, url, image }, index) => (
          <li key={id}>
            <CategoryCard
              title={title}
              url={url}
              image={image}
              lightingTarget={id === 1}
              sizes={`${desktopImageSize}, ${index === 0 ? "calc(100vw - 2rem)" : "calc((100vw - 3rem) / 2)"}`}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
