"use client";

import { useCallback, useRef, useState, type CSSProperties, type ReactNode } from "react";
import Image from "next/image";
import ArrowDown from "lucide-react/icons/arrow-down";
import Power from "lucide-react/icons/power";
import styles from "./hero-banner.module.css";
import { useLightingScroll } from "./useLightingScroll";

type LampState = {
  source: string;
  mobileBackground: string;
  desktopBackground: string;
};

type HeroLampProps = {
  on: LampState;
  off: LampState;
  children: ReactNode;
  productLink: ReactNode;
};

export function HeroLamp({ on, off, children, productLink }: HeroLampProps) {
  const [wantsLightOn, setWantsLightOn] = useState(false);
  const [onImageReady, setOnImageReady] = useState(false);
  const source = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const movingImage = useRef<HTMLDivElement>(null);
  const turnOn = useCallback(() => setWantsLightOn(true), []);
  useLightingScroll({ source, image: movingImage, content }, turnOn);

  const isOn = wantsLightOn && onImageReady;
  const lamp = isOn ? on : off;
  const imageSizes = "(min-width: 48rem) 50vw, 100vw";
  const background = {
    "--hero-mobile-background": lamp.mobileBackground,
    "--hero-desktop-background": lamp.desktopBackground,
    "--hero-desktop-on-background": on.desktopBackground,
  } as CSSProperties;

  return (
    <section
      className={styles.hero}
      aria-labelledby="hero-title"
      style={background}
    >
      <div ref={source} className={styles.media}>
        <div ref={movingImage} className={styles.lampImage}>
          <div className={styles.lampPhoto}>
            <Image
              src={off.source}
              alt={isOn ? "آباژور موج در حالت روشن" : "آباژور موج در حالت خاموش"}
              className={styles.image}
              fill
              sizes={imageSizes}
              loading="eager"
              fetchPriority="high"
            />
            <Image
              src={on.source}
              alt=""
              className={`${styles.image} ${styles.onImage}`}
              data-visible={isOn}
              data-ready={onImageReady}
              fill
              sizes={imageSizes}
              loading="eager"
              fetchPriority="low"
              onLoad={() => setOnImageReady(true)}
              onError={() => {
                setOnImageReady(false);
                setWantsLightOn(false);
              }}
            />
          </div>
        </div>
      </div>
      <div ref={content} className={styles.content}>
        {children}
        <div className={styles.actions}>
          {productLink}
          <button
            type="button"
            role="switch"
            aria-label="چراغ آباژور"
            aria-checked={isOn}
            className={styles.lightSwitch}
            onClick={() => setWantsLightOn((value) => !value)}
          >
            <span className={styles.switchTrack} aria-hidden="true">
              <span className={styles.switchThumb}>
                <Power size={16} />
              </span>
            </span>
            <span className={styles.switchLabel} aria-hidden="true">
              <span data-visible={isOn}>روشن</span>
              <span data-visible={!isOn}>خاموش</span>
            </span>
          </button>
        </div>
        <a href="#collections" className={styles.scrollForMore}>
          برای مشاهده بیشتر اسکرول کنید
          <ArrowDown size={20} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
