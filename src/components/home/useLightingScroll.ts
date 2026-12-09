import { useEffect, type RefObject } from "react";

type LightingScrollRefs = {
  source: RefObject<HTMLDivElement | null>;
  image: RefObject<HTMLDivElement | null>;
  content: RefObject<HTMLDivElement | null>;
};

function interpolate(start: number, end: number, progress: number) {
  return start + (end - start) * progress;
}

export function useLightingScroll(
  { source, image, content }: LightingScrollRefs,
  turnOn: () => void,
) {
  useEffect(() => {
    const sourceFrame = source.current;
    const movingImage = image.current;
    const heroContent = content.current;
    const hero = sourceFrame?.closest("section");
    const page = hero?.closest("main");
    const categories = page?.querySelector<HTMLElement>("#collections");
    const target = categories?.querySelector<HTMLElement>(
      "[data-lighting-target]",
    );
    const categoriesHeader = categories?.querySelector<HTMLElement>(
      "[data-collections-header]",
    );
    const header = document.querySelector<HTMLElement>("[data-site-header]");
    if (
      !sourceFrame ||
      !movingImage ||
      !heroContent ||
      !hero ||
      !target ||
      !categories ||
      !page
    ) {
      return;
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktop = window.matchMedia("(min-width: 48rem)");
    let previousProgress = 0;
    let animationFrame = 0;

    const clearTransition = () => {
      page.removeAttribute("data-lighting-moving");
      page.style.removeProperty("--hero-content-opacity");
      page.style.removeProperty("--hero-content-shift");
      page.style.removeProperty("--hero-content-clip");
      categories.style.removeProperty("--collections-progress");
      categories.style.removeProperty("--collections-header-size");
      categories.style.removeProperty("--collections-header-top");
      movingImage.removeAttribute("style");
    };

    const update = () => {
      animationFrame = 0;
      const scroll = window.scrollY;
      const headerHeight = header?.offsetHeight ?? 0;
      const start = Math.max(
        0,
        page.getBoundingClientRect().top + scroll - headerHeight,
      );
      const end = Math.max(
        start + 1,
        categories.getBoundingClientRect().top + scroll - headerHeight,
      );
      // A fragment jump can round a fractional layout coordinate to a pixel.
      const progress =
        end - scroll <= 1 ? 1 : Math.max(0, (scroll - start) / (end - start));

      if (previousProgress < 1 && progress === 1) {
        turnOn();
      }
      previousProgress = progress;

      if (reducedMotion.matches || progress === 0 || progress === 1) {
        clearTransition();
        return;
      }

      const from = sourceFrame.getBoundingClientRect();
      const to = target.getBoundingClientRect();
      if (!from.width || !from.height || !to.width || !to.height) {
        clearTransition();
        return;
      }

      const isDesktop = desktop.matches;
      const fromTop = from.top + scroll - start;
      // Use the card's final viewport position so it cannot pull the image
      // back upward as the page scrolls. Shrink before most of the descent.
      const toTop = isDesktop ? to.top + scroll - end : to.top;
      const frameProgress = isDesktop ? progress * (2 - progress) : progress;
      const verticalProgress = isDesktop ? progress ** 2 : progress;

      const left = interpolate(from.left, to.left, frameProgress);
      const top = interpolate(fromTop, toTop, verticalProgress);
      const backdropWidth = isDesktop
        ? hero.getBoundingClientRect().width
        : from.width;
      const contentBounds = isDesktop
        ? heroContent.getBoundingClientRect()
        : null;
      const categoriesHeaderSize = isDesktop
        ? categoriesHeader?.getBoundingClientRect().height
        : undefined;
      const width = interpolate(backdropWidth, to.width, frameProgress);
      const height = interpolate(from.height, to.height, frameProgress);

      movingImage.style.setProperty(
        "--lighting-transform",
        `translate3d(${left}px, ${top}px, 0)`,
      );
      movingImage.style.setProperty("--lighting-width", `${width}px`);
      movingImage.style.setProperty("--lighting-height", `${height}px`);
      const lightOpacity = Math.min(1, progress * 2);
      movingImage.style.setProperty("--lighting-opacity", String(lightOpacity));

      let contentOpacity = Math.max(0, 1 - progress * 3);
      if (contentBounds) {
        const photoWidth = interpolate(from.width, to.width, frameProgress);
        movingImage.style.setProperty(
          "--lighting-photo-width",
          `${photoWidth}px`,
        );
        movingImage.style.setProperty(
          "--lighting-edge-opacity",
          String(1 - frameProgress),
        );
        movingImage.style.setProperty(
          "--lighting-on-percent",
          `${lightOpacity * 100}%`,
        );

        const backdropRetraction = from.left + backdropWidth - (left + width);
        const contentShift = Math.min(
          Math.max(0, backdropRetraction) * 0.75,
          from.width * 0.2,
          112,
        );
        page.style.setProperty("--hero-content-shift", `-${contentShift}px`);

        // Clip the copy to the moving backdrop without changing the layout.
        const clip = [
          top - contentBounds.top,
          contentBounds.right - (left + width),
          contentBounds.bottom - (top + height),
          left - contentBounds.left,
        ]
          .map((inset) => `${inset}px`)
          .join(" ");
        page.style.setProperty("--hero-content-clip", `inset(${clip})`);

        // Scroll starts the desktop fade; CSS controls how long it takes.
        contentOpacity = progress < 0.065 ? 1 : 0;
      }
      page.style.setProperty("--hero-content-opacity", String(contentOpacity));
      categories.style.setProperty("--collections-progress", String(progress));
      if (categoriesHeaderSize !== undefined) {
        categories.style.setProperty(
          "--collections-header-size",
          `${categoriesHeaderSize}px`,
        );
        categories.style.setProperty(
          "--collections-header-top",
          `${headerHeight}px`,
        );
      }
      page.setAttribute("data-lighting-moving", "");
    };

    function scheduleUpdate() {
      if (!animationFrame)
        animationFrame = window.requestAnimationFrame(update);
    }

    const observer = new ResizeObserver(scheduleUpdate);
    for (const element of [
      sourceFrame,
      target,
      categories,
      categoriesHeader,
      page,
      header,
    ]) {
      if (element) observer.observe(element);
    }

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    reducedMotion.addEventListener("change", scheduleUpdate);
    scheduleUpdate();

    return () => {
      window.cancelAnimationFrame(animationFrame);
      observer.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      reducedMotion.removeEventListener("change", scheduleUpdate);
      clearTransition();
    };
  }, [source, image, content, turnOn]);
}
