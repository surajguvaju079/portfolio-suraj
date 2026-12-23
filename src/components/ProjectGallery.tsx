"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import styles from "./project-gallery.module.css";

export interface ProjectScreenshot {
  src: string;
  alt: string;
  width: number;
  height: number;
  kind: "web" | "mobile";
}

interface ProjectGalleryProps {
  name: string;
  screenshots: ProjectScreenshot[];
  theme?: string;
  interactive?: boolean;
  expanded?: boolean;
  priority?: boolean;
}

export function ProjectGallery({
  name,
  screenshots,
  theme = "default",
  interactive = true,
  expanded = false,
  priority = false,
}: ProjectGalleryProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const previousOverflow = useRef("");
  const isOpen = useRef(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const web = screenshots.find((screen) => screen.kind === "web");
  const mobile = screenshots.filter((screen) => screen.kind === "mobile");
  const active = screenshots[activeIndex];
  const layout = web ? (mobile.length ? "mixed" : "web") : "mobile";

  useEffect(
    () => () => {
      if (isOpen.current)
        document.body.style.overflow = previousOverflow.current;
    },
    []
  );

  const openGallery = () => {
    if (!dialogRef.current || isOpen.current) return;
    setActiveIndex(0);
    previousOverflow.current = document.body.style.overflow;
    dialogRef.current.showModal();
    document.body.style.overflow = "hidden";
    isOpen.current = true;
  };

  const move = (direction: number) => {
    setActiveIndex(
      (index) => (index + direction + screenshots.length) % screenshots.length
    );
  };

  if (!active) return null;

  return (
    <>
      <div
        className={`${styles.showcase} ${expanded ? styles.expanded : ""}`}
        data-layout={layout}
        data-theme={theme}
        data-screenshot-count={screenshots.length}
      >
        {web && (
          <div className={styles.web}>
            <div className={styles.browserBar} aria-hidden="true">
              <i />
              <i />
              <i />
              <span>Web</span>
            </div>
            <Image
              src={web.src}
              alt={web.alt}
              width={web.width}
              height={web.height}
              sizes={
                expanded
                  ? "(max-width: 760px) 90vw, 900px"
                  : "(max-width: 640px) 90vw, 600px"
              }
              priority={priority}
            />
          </div>
        )}
        {mobile.length > 0 && (
          <div className={styles.phones}>
            {mobile.map((screen, index) => (
              <div
                key={screen.src}
                className={styles.phone}
                data-fan={
                  mobile.length === 1
                    ? "center"
                    : index === 0
                    ? "left"
                    : index === mobile.length - 1
                    ? "right"
                    : "center"
                }
              >
                <Image
                  src={screen.src}
                  alt={screen.alt}
                  width={screen.width}
                  height={screen.height}
                  sizes={
                    expanded
                      ? "(max-width: 640px) 28vw, 240px"
                      : "(max-width: 640px) 28vw, 180px"
                  }
                  priority={priority}
                />
              </div>
            ))}
          </div>
        )}
        <div className={styles.caption}>
          <span>
            {layout === "mixed"
              ? "Web + mobile"
              : layout === "mobile"
              ? "App screenshots"
              : "Website preview"}
          </span>
          {interactive && (
            <button
              type="button"
              onClick={openGallery}
              aria-label={`View ${name} screenshots`}
            >
              View{" "}
              {screenshots.length === 1
                ? "screenshot"
                : `${screenshots.length} screenshots`}
            </button>
          )}
        </div>
      </div>

      {interactive && (
        <dialog
          ref={dialogRef}
          className={styles.dialog}
          aria-label={`${name} screenshots`}
          onClick={(event) => {
            if (event.target === dialogRef.current) dialogRef.current.close();
          }}
          onClose={() => {
            document.body.style.overflow = previousOverflow.current;
            isOpen.current = false;
          }}
          onKeyDown={(event) => {
            if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
              event.preventDefault();
              move(event.key === "ArrowRight" ? 1 : -1);
            }
          }}
        >
          <div className={styles.viewer}>
            <div className={styles.viewerHeader}>
              <div>
                <strong>{name}</strong>
                <p aria-live="polite">
                  {activeIndex + 1} / {screenshots.length} ·{" "}
                  {active.kind === "web" ? "Web" : "Mobile"}
                </p>
              </div>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                aria-label="Close screenshots"
              >
                Close
              </button>
            </div>
            <div className={styles.fullImage}>
              <Image
                key={active.src}
                src={active.src}
                alt={active.alt}
                width={active.width}
                height={active.height}
                sizes="90vw"
              />
            </div>
            <p className={styles.imageDescription} aria-live="polite">
              {active.alt}
            </p>
            <div className={styles.viewerActions}>
              {screenshots.length > 1 && (
                <button type="button" onClick={() => move(-1)}>
                  Previous
                </button>
              )}
              <a href={active.src} target="_blank" rel="noopener noreferrer">
                Open original image
              </a>
              {screenshots.length > 1 && (
                <button type="button" onClick={() => move(1)}>
                  Next
                </button>
              )}
            </div>
            {screenshots.length > 1 && (
              <div
                className={styles.thumbnails}
                aria-label="Choose a screenshot"
              >
                {screenshots.map((screen, index) => (
                  <button
                    key={screen.src}
                    type="button"
                    aria-label={`Show ${screen.alt}`}
                    aria-pressed={index === activeIndex}
                    onClick={() => setActiveIndex(index)}
                  >
                    <Image
                      src={screen.src}
                      alt=""
                      width={screen.width}
                      height={screen.height}
                      sizes="64px"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        </dialog>
      )}
    </>
  );
}
