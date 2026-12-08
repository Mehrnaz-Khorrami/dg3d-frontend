import { join } from "node:path";
import Link from "next/link";
import ArrowLeft from "lucide-react/icons/arrow-left";
import sharp, { type Region, type Sharp } from "sharp";
import { HeroLamp } from "./HeroLamp";
import styles from "./hero-banner.module.css";

async function sampleEdge(image: Sharp, region: Region) {
  const [red, green, blue] = await image
    .clone()
    .extract(region)
    .resize(1, 1, { fit: "fill" })
    .toColourspace("srgb")
    .removeAlpha()
    .raw()
    .toBuffer();

  return `rgb(${red} ${green} ${blue})`;
}

async function getHeroBackgrounds(source: string) {
  "use cache";

  const image = sharp(join(process.cwd(), "public", source));
  const { width, height } = await image.metadata();
  const edgeSize = Math.min(20, width, height);
  return Promise.all([
    sampleEdge(image, {
      left: 0,
      top: height - edgeSize,
      width,
      height: edgeSize,
    }),
    sampleEdge(image, {
      left: width - edgeSize,
      top: 0,
      width: edgeSize,
      height,
    }),
  ]);
}

async function getLampState(source: string) {
  const [mobileBackground, desktopBackground] = await getHeroBackgrounds(source);
  return { source, mobileBackground, desktopBackground };
}

export async function HeroBanner() {
  const [on, off] = await Promise.all([
    getLampState("/images/wave-mobile-on.webp"),
    getLampState("/images/wave-mobile-off.webp"),
  ]);

  return (
    <HeroLamp
      on={on}
      off={off}
      productLink={
        <Link href="/products" className={styles.productLink}>
          مشاهده محصول
          <ArrowLeft />
        </Link>
      }
    >
      <p className={styles.description}>
        <span className={styles.divider}>──</span> مجموعه روشنایی
      </p>
      <h1 id="hero-title">آباژور موج</h1>
      <p className={styles.subtitle}>نوری گرم از میان شیارهای پیچ خورده</p>
    </HeroLamp>
  );
}
