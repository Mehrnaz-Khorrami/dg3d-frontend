"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import Image from "next/image";
import ArrowDown from "lucide-react/icons/arrow-down";
import Power from "lucide-react/icons/power";
import styles from "./hero-banner.module.css";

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
  const isOn = wantsLightOn && onImageReady;
  const lamp = isOn ? on : off;
  const imageSizes = "(min-width: 48rem) 50vw, 100vw";
  const background = {
    "--hero-mobile-background": lamp.mobileBackground,
    "--hero-desktop-background": lamp.desktopBackground,
  } as CSSProperties;

  return (
    <section
      className={styles.hero}
      aria-labelledby="hero-title"
      style={background}
    >
      <div className={styles.media}>
        <Image
          src={off.source}
          alt={isOn ? "آباژور موج در حالت روشن" : "آباژور موج در حالت خاموش"}
          className={styles.image}
          fill
          sizes={imageSizes}
          loading="eager"
          fetchPriority="high"
        />
        {(wantsLightOn || onImageReady) && (
          <Image
            src={on.source}
            alt=""
            className={`${styles.image} ${styles.onImage}`}
            data-visible={isOn}
            fill
            sizes={imageSizes}
            loading="eager"
            onLoad={({ currentTarget: image }) => {
              // Give the browser a frame to establish the hidden layer.
              requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                  if (image.isConnected) setOnImageReady(true);
                });
              });
            }}
            onError={() => {
              setOnImageReady(false);
              setWantsLightOn(false);
            }}
          />
        )}
      </div>
      <div className={styles.content}>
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
        <p className={styles.scrollForMore}>
          برای مشاهده بیشتر اسکرول کنید
          <ArrowDown size={20} aria-hidden="true" />
        </p>
      </div>
    </section>
  );
}
